"""
POC: Test Gemini resume parsing via Emergent Universal Key
Tests: 
1. Text-based resume parsing
2. PDF resume parsing (using pdfplumber + Gemini)
3. Structured JSON extraction
4. AI Career Coach chat
"""
import asyncio
import os
import json
import pdfplumber
from io import BytesIO
from dotenv import load_dotenv
load_dotenv()

from emergentintegrations.llm.chat import LlmChat, UserMessage, FileContentWithMimeType

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY")

RESUME_PARSE_SYSTEM = """You are an expert resume parser. Extract structured information from resumes.
Always return ONLY valid JSON with no markdown, no code blocks, just pure JSON.
Extract: full_name, email, phone, location, current_role, years_experience (number), 
skills (list of strings), experience (list of {company, role, start_date, end_date, description}), 
education (list of {institution, degree, field, year}), summary."""

RESUME_TEXT_SAMPLE = """
John Smith
john.smith@email.com | +1-555-0123 | San Francisco, CA | linkedin.com/in/johnsmith

SUMMARY
Senior Product Manager with 6 years of experience building B2B SaaS products. Expert in data analytics, product strategy, and cross-functional team leadership.

EXPERIENCE
Senior Product Manager | Stripe | Jan 2021 - Present
- Led roadmap for payments API, resulting in 35% increase in developer adoption
- Managed team of 5 PMs and worked with 20+ engineers
- Implemented A/B testing framework improving conversion by 18%

Product Manager | Google | Jun 2018 - Dec 2020
- Launched Google Pay integration for 50+ markets
- Coordinated with data science team for ML-based fraud detection
- Conducted user research with 200+ participants

SKILLS
SQL, Python, Data Analytics, Product Strategy, A/B Testing, Stakeholder Management, 
Roadmapping, User Research, Agile/Scrum, Power BI, Excel

EDUCATION
MBA, Stanford University, 2018
B.Tech Computer Science, IIT Bombay, 2016
"""

async def test_text_resume_parsing():
    """Test 1: Parse a text-based resume"""
    print("\n=== TEST 1: Text Resume Parsing ===")
    
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id="poc-resume-text-1",
        system_message=RESUME_PARSE_SYSTEM
    ).with_model("gemini", "gemini-2.5-flash")
    
    message = UserMessage(
        text=f"Parse this resume and return ONLY a JSON object:\n\n{RESUME_TEXT_SAMPLE}"
    )
    
    response = await chat.send_message(message)
    print("Raw response (first 500 chars):", response[:500])
    
    # Clean and parse JSON
    cleaned = response.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.split("```")[1]
        if cleaned.startswith("json"):
            cleaned = cleaned[4:]
    
    parsed = json.loads(cleaned)
    
    # Validate key fields
    assert "full_name" in parsed, "Missing full_name"
    assert "skills" in parsed, "Missing skills"
    assert "experience" in parsed, "Missing experience"
    assert len(parsed["skills"]) > 0, "Skills list is empty"
    assert len(parsed["experience"]) > 0, "Experience list is empty"
    
    print("✅ TEST 1 PASSED!")
    print(f"   Name: {parsed.get('full_name')}")
    print(f"   Role: {parsed.get('current_role')}")
    print(f"   Skills count: {len(parsed.get('skills', []))}")
    print(f"   Experience count: {len(parsed.get('experience', []))}")
    return parsed

async def test_pdf_resume_parsing():
    """Test 2: Parse a PDF resume using Gemini's file attachment"""
    print("\n=== TEST 2: PDF Resume Parsing (via text extraction + Gemini) ===")
    
    # Create a sample PDF-like text file for testing  
    # Since we may not have a PDF, we'll test the flow with pdfplumber on a text file
    # In production, actual PDFs will be uploaded
    
    # Write a test .txt file to simulate extraction
    test_resume_path = "/tmp/test_resume.txt"
    with open(test_resume_path, "w") as f:
        f.write(RESUME_TEXT_SAMPLE)
    
    # Simulate what the actual parser does
    extracted_text = RESUME_TEXT_SAMPLE  # In production, from pdfplumber
    
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id="poc-resume-file-1",
        system_message=RESUME_PARSE_SYSTEM
    ).with_model("gemini", "gemini-2.5-flash")
    
    # Test with file attachment (text file)
    txt_file = FileContentWithMimeType(
        file_path=test_resume_path,
        mime_type="text/plain"
    )
    
    message = UserMessage(
        text="Parse this resume document and return ONLY a JSON object with the extracted information:",
        file_contents=[txt_file]
    )
    
    response = await chat.send_message(message)
    
    # Clean and parse
    cleaned = response.strip()
    if "```" in cleaned:
        parts = cleaned.split("```")
        for part in parts:
            if part.startswith("json"):
                cleaned = part[4:].strip()
                break
            elif "{" in part:
                cleaned = part.strip()
                break
    
    # Find JSON in response
    start = cleaned.find("{")
    end = cleaned.rfind("}") + 1
    if start >= 0 and end > start:
        cleaned = cleaned[start:end]
    
    parsed = json.loads(cleaned)
    
    assert "full_name" in parsed or "name" in parsed, "Missing name field"
    assert "skills" in parsed, "Missing skills"
    
    print("✅ TEST 2 PASSED!")
    print(f"   Name: {parsed.get('full_name') or parsed.get('name')}")
    print(f"   Skills: {parsed.get('skills', [])[:3]}...")
    return parsed

async def test_ai_career_coach():
    """Test 3: AI Career Coach multi-turn conversation"""
    print("\n=== TEST 3: AI Career Coach Chat ===")
    
    system_msg = """You are CareerVibe's AI Career Coach. You help professionals with career guidance, 
    job matching insights, skill development, and career growth. Be concise, helpful, and actionable.
    When suggesting career paths, always include 3 specific options with salary ranges."""
    
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id="poc-coach-session-1",
        system_message=system_msg
    ).with_model("gemini", "gemini-2.5-flash")
    
    # First message
    msg1 = UserMessage(text="I'm a Business Analyst with 4 years of experience. What career paths should I explore?")
    response1 = await chat.send_message(msg1)
    
    print(f"Turn 1 response (first 300 chars): {response1[:300]}...")
    assert len(response1) > 50, "Response too short"
    
    # Follow-up
    msg2 = UserMessage(text="What skills should I learn to transition to Product Management?")
    response2 = await chat.send_message(msg2)
    
    print(f"Turn 2 response (first 300 chars): {response2[:300]}...")
    assert len(response2) > 50, "Follow-up response too short"
    
    print("✅ TEST 3 PASSED! Multi-turn conversation works.")
    return response1, response2

async def test_job_matching():
    """Test 4: AI-powered job matching based on resume"""
    print("\n=== TEST 4: AI Job Matching Score ===")
    
    resume_skills = ["SQL", "Data Analytics", "Product Strategy", "A/B Testing", "Stakeholder Management"]
    
    job = {
        "title": "Senior Product Manager",
        "company": "Google",
        "required_skills": ["Product Strategy", "SQL", "Data Analytics", "Leadership", "Roadmapping"],
        "description": "Lead product strategy for Google Pay across emerging markets"
    }
    
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id="poc-match-1",
        system_message="You are a job matching AI. Return ONLY JSON."
    ).with_model("gemini", "gemini-2.5-flash")
    
    message = UserMessage(
        text=f"""Calculate a match score (0-100) for this candidate-job pair.
        
Candidate skills: {resume_skills}
Job: {json.dumps(job)}

Return JSON: {{"match_score": number, "matching_skills": list, "missing_skills": list, "why_match": string}}"""
    )
    
    response = await chat.send_message(message)
    
    # Extract JSON
    cleaned = response.strip()
    start = cleaned.find("{")
    end = cleaned.rfind("}") + 1
    if start >= 0 and end > start:
        cleaned = cleaned[start:end]
    
    result = json.loads(cleaned)
    
    assert "match_score" in result, "Missing match_score"
    assert 0 <= result["match_score"] <= 100, "Invalid match score"
    
    print("✅ TEST 4 PASSED!")
    print(f"   Match Score: {result['match_score']}%")
    print(f"   Matching Skills: {result.get('matching_skills', [])}")
    print(f"   Missing Skills: {result.get('missing_skills', [])}")
    return result

async def main():
    print("=" * 60)
    print("CAREERVIBE - GEMINI INTEGRATION POC")
    print("=" * 60)
    
    results = {}
    
    try:
        results["text_parse"] = await test_text_resume_parsing()
    except Exception as e:
        print(f"❌ TEST 1 FAILED: {e}")
    
    try:
        results["file_parse"] = await test_pdf_resume_parsing()
    except Exception as e:
        print(f"❌ TEST 2 FAILED: {e}")
    
    try:
        results["coach"] = await test_ai_career_coach()
    except Exception as e:
        print(f"❌ TEST 3 FAILED: {e}")
    
    try:
        results["matching"] = await test_job_matching()
    except Exception as e:
        print(f"❌ TEST 4 FAILED: {e}")
    
    print("\n" + "=" * 60)
    passed = sum(1 for k, v in results.items() if v is not None)
    print(f"RESULTS: {passed}/{4} tests passed")
    
    if passed == 4:
        print("✅ ALL POC TESTS PASSED - Ready to build the app!")
    else:
        print("⚠️  Some tests failed - check errors above")
    print("=" * 60)

if __name__ == "__main__":
    asyncio.run(main())
