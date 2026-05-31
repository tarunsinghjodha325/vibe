"""Resume parsing utilities using Gemini"""
import os
import json
import asyncio
from typing import Optional
import pdfplumber
from docx import Document
from io import BytesIO
from dotenv import load_dotenv
load_dotenv()

from emergentintegrations.llm.chat import LlmChat, UserMessage, FileContentWithMimeType

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")

RESUME_PARSE_SYSTEM = """You are an expert resume parser. Extract structured information from resumes.
Always return ONLY valid JSON with no markdown code blocks, no backticks, no additional text.
Extract all available information."""

RESUME_PARSE_PROMPT = """Parse this resume and return ONLY a JSON object with these exact fields:
{
  "full_name": "string",
  "email": "string",
  "phone": "string",
  "location": "string",
  "current_role": "string (most recent job title)",
  "years_experience": number,
  "summary": "string (brief professional summary)",
  "skills": ["skill1", "skill2", ...],
  "experience": [
    {"company": "string", "role": "string", "start_date": "string", "end_date": "string", "description": "string"}
  ],
  "education": [
    {"institution": "string", "degree": "string", "field": "string", "year": "string"}
  ]
}

Resume text:
"""

def extract_text_from_pdf(file_content: bytes) -> str:
    """Extract text from PDF bytes"""
    try:
        with pdfplumber.open(BytesIO(file_content)) as pdf:
            text = ""
            for page in pdf.pages:
                text += page.extract_text() or ""
            return text
    except Exception as e:
        return f"Error extracting PDF: {str(e)}"

def extract_text_from_docx(file_content: bytes) -> str:
    """Extract text from DOCX bytes"""
    try:
        doc = Document(BytesIO(file_content))
        text = "\n".join([para.text for para in doc.paragraphs])
        return text
    except Exception as e:
        return f"Error extracting DOCX: {str(e)}"

def clean_json_response(response: str) -> str:
    """Clean and extract JSON from response"""
    response = response.strip()
    # Remove markdown code blocks
    if "```" in response:
        parts = response.split("```")
        for part in parts:
            if part.startswith("json"):
                response = part[4:].strip()
                break
            elif "{" in part: 
                response = part.strip()
                break
    # Find JSON boundaries
    start = response.find("{")
    end = response.rfind("}") + 1
    if start >= 0 and end > start:
        response = response[start:end]
    return response

async def parse_resume_text(text: str) -> dict:
    """Parse resume text using Gemini"""
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"resume-parse-{hash(text) % 100000}",
        system_message=RESUME_PARSE_SYSTEM
    ).with_model("gemini", "gemini-2.5-flash")
    
    message = UserMessage(text=RESUME_PARSE_PROMPT + text)
    response = await chat.send_message(message)
    
    cleaned = clean_json_response(response)
    parsed = json.loads(cleaned)
    
    # Ensure all required fields exist
    defaults = {
        "full_name": "", "email": "", "phone": "", "location": "",
        "current_role": "", "years_experience": 0, "summary": "",
        "skills": [], "experience": [], "education": []
    }
    for key, default in defaults.items():
        if key not in parsed:
            parsed[key] = default
    
    return parsed

async def parse_resume_file(file_content: bytes, filename: str, temp_path: str) -> dict:
    """Parse resume file using Gemini with file attachment for PDFs"""
    ext = filename.lower().split(".")[-1]
    
    if ext == "pdf":
        # Use Gemini file attachment for PDFs
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"resume-pdf-{hash(filename) % 100000}",
                system_message=RESUME_PARSE_SYSTEM
            ).with_model("gemini", "gemini-2.5-flash")
            
            pdf_file = FileContentWithMimeType(
                file_path=temp_path,
                mime_type="application/pdf"
            )
            
            message = UserMessage(
                text="Parse this resume PDF and return ONLY a JSON object:\n" + RESUME_PARSE_PROMPT.split("Resume text:")[0],
                file_contents=[pdf_file]
            )
            
            response = await chat.send_message(message)
            cleaned = clean_json_response(response)
            parsed = json.loads(cleaned)
            
            defaults = {
                "full_name": "", "email": "", "phone": "", "location": "",
                "current_role": "", "years_experience": 0, "summary": "",
                "skills": [], "experience": [], "education": []
            }
            for key, default in defaults.items():
                if key not in parsed:
                    parsed[key] = default
            return parsed
        except Exception as e:
            # Fallback: extract text and parse
            text = extract_text_from_pdf(file_content)
            return await parse_resume_text(text)
    
    elif ext in ["docx", "doc"]:
        text = extract_text_from_docx(file_content)
        return await parse_resume_text(text)
    
    elif ext == "txt":
        text = file_content.decode("utf-8", errors="ignore")
        return await parse_resume_text(text)
    
    else:
        raise ValueError(f"Unsupported file format: {ext}")

def calculate_match_score(user_skills: list, job_required_skills: list) -> dict:
    """Calculate job match score based on skill overlap"""
    if not user_skills or not job_required_skills:
        return {"score": 50, "matching_skills": [], "missing_skills": job_required_skills}
    
    user_skills_lower = [s.lower() for s in user_skills]
    matching = []
    missing = []
    
    for skill in job_required_skills:
        skill_lower = skill.lower()
        # Check for exact or partial match
        matched = any(
            skill_lower in us or us in skill_lower or 
            (len(skill_lower) > 3 and any(word in us for word in skill_lower.split()))
            for us in user_skills_lower
        )
        if matched:
            matching.append(skill)
        else:
            missing.append(skill)
    
    if not job_required_skills:
        score = 50
    else:
        score = int((len(matching) / len(job_required_skills)) * 100)
        # Add bonus for having more skills than required
        bonus = min(10, len(user_skills) // 3)
        score = min(99, score + bonus)
    
    return {
        "score": max(30, score),  # Minimum 30% for any match
        "matching_skills": matching,
        "missing_skills": missing
    }
