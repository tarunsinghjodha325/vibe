"""CareerVibe - AI-Powered Career Platform Backend"""
import os
import uuid
import json
import asyncio
from datetime import datetime, timedelta
from typing import Optional, List
import tempfile

from fastapi import FastAPI, HTTPException, Depends, UploadFile, File, Form, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
import bcrypt
import jwt as pyjwt
from dotenv import load_dotenv

from models import UserSignup, UserLogin, ProfileUpdate, SpendCredits, ChatMessage
from mock_data import MOCK_JOBS, CAREER_PATHS, LEARNING_COURSES
from resume_parser import parse_resume_file, calculate_match_score

load_dotenv()

app = FastAPI(title="CareerVibe API", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database
MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = os.environ.get("DB_NAME", "careervibe")
JWT_SECRET = os.environ.get("JWT_SECRET", "careervibe_secret_key_2024")
EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

# Security
security = HTTPBearer(auto_error=False)

def serialize_doc(doc):
    """Convert MongoDB document to JSON-serializable dict"""
    if doc is None:
        return None
    result = {}
    for k, v in doc.items():
        if k == "_id":
            result["id"] = str(v)
        elif isinstance(v, ObjectId):
            result[k] = str(v)
        elif isinstance(v, datetime):
            result[k] = v.isoformat()
        elif isinstance(v, list):
            result[k] = [serialize_doc(i) if isinstance(i, dict) else (str(i) if isinstance(i, ObjectId) else i) for i in v]
        elif isinstance(v, dict):
            result[k] = serialize_doc(v)
        else:
            result[k] = v
    return result

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode(), hashed.encode())

def create_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.utcnow() + timedelta(days=30)
    }
    return pyjwt.encode(payload, JWT_SECRET, algorithm="HS256")

def decode_token(token: str) -> Optional[str]:
    try:
        payload = pyjwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        return payload.get("sub")
    except:
        return None

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    user_id = decode_token(credentials.credentials)
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

async def get_optional_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        return None
    user_id = decode_token(credentials.credentials)
    if not user_id:
        return None
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    return user

# ========================
# AUTH ROUTES
# ========================

@app.post("/api/auth/signup")
async def signup(data: UserSignup):
    # Check if email exists
    existing = await db.users.find_one({"email": data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed = hash_password(data.password)
    now = datetime.utcnow()
    
    user = {
        "full_name": data.full_name,
        "email": data.email,
        "password": hashed,
        "is_premium": False,
        "credits": 1000,
        "resume_uploaded": False,
        "onboarding_complete": False,
        "target_role": "",
        "goals": "",
        "current_situation": "",
        "created_at": now,
        "updated_at": now,
    }
    
    result = await db.users.insert_one(user)
    user_id = str(result.inserted_id)
    token = create_token(user_id)
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "full_name": data.full_name,
            "email": data.email,
            "is_premium": False,
            "credits": 1000,
            "resume_uploaded": False,
            "onboarding_complete": False,
        }
    }

@app.post("/api/auth/login")
async def login(data: UserLogin):
    user = await db.users.find_one({"email": data.email})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not verify_password(data.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    user_id = str(user["_id"])
    token = create_token(user_id)
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "full_name": user["full_name"],
            "email": user["email"],
            "is_premium": user.get("is_premium", False),
            "credits": user.get("credits", 1000),
            "resume_uploaded": user.get("resume_uploaded", False),
            "onboarding_complete": user.get("onboarding_complete", False),
            "target_role": user.get("target_role", ""),
        }
    }

@app.get("/api/auth/me")
async def get_me(current_user=Depends(get_current_user)):
    user = current_user
    profile = await db.profiles.find_one({"user_id": str(user["_id"])})
    
    return {
        "id": str(user["_id"]),
        "full_name": user["full_name"],
        "email": user["email"],
        "is_premium": user.get("is_premium", False),
        "credits": user.get("credits", 1000),
        "resume_uploaded": user.get("resume_uploaded", False),
        "onboarding_complete": user.get("onboarding_complete", False),
        "target_role": user.get("target_role", ""),
        "goals": user.get("goals", ""),
        "current_situation": user.get("current_situation", ""),
        "profile": serialize_doc(profile) if profile else None
    }

# ========================
# RESUME ROUTES
# ========================

@app.post("/api/resume/upload")
async def upload_resume(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user)
):
    # Validate file type
    allowed_types = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"]
    allowed_exts = ["pdf", "docx", "doc", "txt"]
    
    filename = file.filename or "resume.pdf"
    ext = filename.lower().split(".")[-1]
    
    if ext not in allowed_exts:
        raise HTTPException(status_code=400, detail=f"File type not supported. Use PDF, DOCX, or TXT")
    
    # Read file content
    content = await file.read()
    
    # Save to temp file for Gemini
    with tempfile.NamedTemporaryFile(suffix=f".{ext}", delete=False) as tmp:
        tmp.write(content)
        temp_path = tmp.name
    
    try:
        # Parse resume using Gemini
        parsed = await parse_resume_file(content, filename, temp_path)
    except Exception as e:
        # Fallback with basic extraction
        parsed = {
            "full_name": current_user.get("full_name", ""),
            "email": current_user.get("email", ""),
            "phone": "",
            "location": "",
            "current_role": "Professional",
            "years_experience": 3,
            "summary": "Experienced professional",
            "skills": ["Communication", "Leadership", "Problem Solving"],
            "experience": [],
            "education": []
        }
    finally:
        # Clean up temp file
        try:
            os.unlink(temp_path)
        except:
            pass
    
    user_id = str(current_user["_id"])
    now = datetime.utcnow()
    
    # Save resume data
    resume_doc = {
        "user_id": user_id,
        "filename": filename,
        "parsed_data": parsed,
        "uploaded_at": now,
    }
    
    # Upsert resume
    await db.resumes.replace_one(
        {"user_id": user_id},
        resume_doc,
        upsert=True
    )
    
    # Update/create profile
    profile_data = {
        "user_id": user_id,
        "full_name": parsed.get("full_name") or current_user["full_name"],
        "email": parsed.get("email") or current_user["email"],
        "phone": parsed.get("phone", ""),
        "location": parsed.get("location", ""),
        "current_role": parsed.get("current_role", "Professional"),
        "years_experience": parsed.get("years_experience", 0),
        "summary": parsed.get("summary", ""),
        "skills": parsed.get("skills", []),
        "experience": parsed.get("experience", []),
        "education": parsed.get("education", []),
        "updated_at": now,
    }
    
    await db.profiles.replace_one(
        {"user_id": user_id},
        profile_data,
        upsert=True
    )
    
    # Update user flags
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$set": {
            "resume_uploaded": True,
            "updated_at": now
        }}
    )
    
    return {
        "success": True,
        "message": "Resume uploaded and analyzed successfully!",
        "parsed_data": parsed,
        "resume_uploaded": True
    }

@app.get("/api/resume")
async def get_resume(current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    resume = await db.resumes.find_one({"user_id": user_id})
    if not resume:
        raise HTTPException(status_code=404, detail="No resume found")
    return serialize_doc(resume)

# ========================
# PROFILE ROUTES
# ========================

@app.get("/api/profile")
async def get_profile(current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    profile = await db.profiles.find_one({"user_id": user_id})
    return serialize_doc(profile) if profile else {}

@app.put("/api/profile")
async def update_profile(data: ProfileUpdate, current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    
    update_data = {k: v for k, v in data.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await db.profiles.update_one(
        {"user_id": user_id},
        {"$set": update_data},
        upsert=True
    )
    
    # Update user fields if relevant
    user_updates = {}
    if data.target_role:
        user_updates["target_role"] = data.target_role
    if data.goals:
        user_updates["goals"] = data.goals
    if data.current_situation:
        user_updates["current_situation"] = data.current_situation
        user_updates["onboarding_complete"] = True
    
    if user_updates:
        await db.users.update_one(
            {"_id": current_user["_id"]},
            {"$set": user_updates}
        )
    
    profile = await db.profiles.find_one({"user_id": user_id})
    return serialize_doc(profile) if profile else {}

@app.post("/api/onboarding/complete")
async def complete_onboarding(
    goals: str = Form(""),
    current_situation: str = Form(""),
    target_role: str = Form(""),
    current_user=Depends(get_current_user)
):
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$set": {
            "onboarding_complete": True,
            "goals": goals,
            "current_situation": current_situation,
            "target_role": target_role,
        }}
    )
    return {"success": True, "onboarding_complete": True}

# ========================
# JOBS ROUTES
# ========================

@app.get("/api/jobs")
async def get_jobs(
    search: Optional[str] = None,
    job_type: Optional[str] = None,
    work_type: Optional[str] = None,
    sort_by: str = "best_match",
    tab: str = "all",
    current_user=Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    profile = await db.profiles.find_one({"user_id": user_id})
    
    user_skills = profile.get("skills", []) if profile else []
    target_role = current_user.get("target_role", "")
    
    jobs = list(MOCK_JOBS)  # copy
    
    # Filter by search
    if search:
        search_lower = search.lower()
        jobs = [j for j in jobs if 
                search_lower in j["title"].lower() or 
                search_lower in j["company"].lower() or
                any(search_lower in tag.lower() for tag in j.get("tags", []))]
    
    # Filter by job type
    if job_type and job_type != "all":
        jobs = [j for j in jobs if j.get("job_type", "").lower() == job_type.lower()]
    
    # Filter by work type
    if work_type and work_type.lower() != "all":
        jobs = [j for j in jobs if j.get("work_type", "").lower() == work_type.lower()]
    
    # Get saved job ids
    saved_docs = await db.saved_jobs.find({"user_id": user_id}).to_list(None)
    saved_ids = {s["job_id"] for s in saved_docs}
    
    # Apply job ids
    applied_docs = await db.applied_jobs.find({"user_id": user_id}).to_list(None)
    applied_ids = {a["job_id"] for a in applied_docs}
    
    # Calculate match scores and add is_saved/is_applied
    for job in jobs:
        match = calculate_match_score(user_skills, job.get("required_skills", []))
        job["match_score"] = match["score"]
        job["matching_skills"] = match["matching_skills"]
        job["missing_skills_list"] = match["missing_skills"]
        job["is_saved"] = job["id"] in saved_ids
        job["is_applied"] = job["id"] in applied_ids
    
    # Tab filter based on match score
    if tab == "high_match":
        jobs = [j for j in jobs if j["match_score"] >= 75]
    elif tab == "good_match":
        jobs = [j for j in jobs if 50 <= j["match_score"] < 75]
    elif tab == "best":
        jobs = sorted(jobs, key=lambda x: x["match_score"], reverse=True)[:10]
    
    # Sort
    if sort_by == "best_match":
        jobs = sorted(jobs, key=lambda x: x["match_score"], reverse=True)
    elif sort_by == "newest":
        jobs = sorted(jobs, key=lambda x: x.get("posted_days", 999))
    elif sort_by == "salary":
        jobs = sorted(jobs, key=lambda x: x.get("salary_max", 0), reverse=True)
    
    return {
        "jobs": jobs,
        "total": len(MOCK_JOBS),
        "filtered": len(jobs),
        "high_match_count": len([j for j in jobs if j["match_score"] >= 75]),
        "good_match_count": len([j for j in jobs if 50 <= j["match_score"] < 75]),
    }

@app.post("/api/jobs/{job_id}/save")
async def save_job(job_id: str, current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    
    # Check if already saved
    existing = await db.saved_jobs.find_one({"user_id": user_id, "job_id": job_id})
    if existing:
        # Unsave
        await db.saved_jobs.delete_one({"user_id": user_id, "job_id": job_id})
        return {"saved": False, "message": "Job removed from saved"}
    
    # Find job details
    job = next((j for j in MOCK_JOBS if j["id"] == job_id), None)
    
    await db.saved_jobs.insert_one({
        "user_id": user_id,
        "job_id": job_id,
        "job_data": job,
        "status": "interested",
        "saved_at": datetime.utcnow()
    })
    
    return {"saved": True, "message": "Job saved successfully"}

@app.get("/api/jobs/saved")
async def get_saved_jobs(
    status: Optional[str] = None,
    current_user=Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    
    query = {"user_id": user_id}
    if status and status != "all":
        query["status"] = status
    
    saved = await db.saved_jobs.find(query).sort("saved_at", -1).to_list(None)
    
    # Get user profile for match scores
    profile = await db.profiles.find_one({"user_id": user_id})
    user_skills = profile.get("skills", []) if profile else []
    
    result = []
    for s in saved:
        job_data = s.get("job_data") or next((j for j in MOCK_JOBS if j["id"] == s["job_id"]), {})
        if job_data:
            match = calculate_match_score(user_skills, job_data.get("required_skills", []))
            job_data["match_score"] = match["score"]
            job_data["missing_skills_list"] = match["missing_skills"]
            job_data["saved_at"] = s["saved_at"]
            job_data["save_status"] = s.get("status", "interested")
            result.append(job_data)
    
    # Count by status
    all_saved = await db.saved_jobs.find({"user_id": user_id}).to_list(None)
    counts = {"all": len(all_saved)}
    for s in all_saved:
        st = s.get("status", "interested")
        counts[st] = counts.get(st, 0) + 1
    
    return {"jobs": result, "counts": counts}

@app.put("/api/jobs/{job_id}/status")
async def update_job_status(
    job_id: str,
    status: str = Form(...),
    current_user=Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    await db.saved_jobs.update_one(
        {"user_id": user_id, "job_id": job_id},
        {"$set": {"status": status}}
    )
    return {"success": True}

@app.post("/api/jobs/{job_id}/apply")
async def apply_job(job_id: str, current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    
    # Check if already applied
    existing = await db.applied_jobs.find_one({"user_id": user_id, "job_id": job_id})
    if existing:
        return {"already_applied": True, "message": "Already applied to this job"}
    
    job = next((j for j in MOCK_JOBS if j["id"] == job_id), None)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Deduct credits
    user = await db.users.find_one({"_id": current_user["_id"]})
    credits = user.get("credits", 0)
    if credits < 10:
        raise HTTPException(status_code=400, detail="Insufficient credits")
    
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$inc": {"credits": -10}}
    )
    
    # Record credit transaction
    await db.credits_ledger.insert_one({
        "user_id": user_id,
        "delta": -10,
        "reason": f"Applied to {job['title']} at {job['company']}",
        "created_at": datetime.utcnow()
    })
    
    # Record application
    await db.applied_jobs.insert_one({
        "user_id": user_id,
        "job_id": job_id,
        "job_data": job,
        "applied_at": datetime.utcnow()
    })
    
    # Update saved job status if exists
    await db.saved_jobs.update_one(
        {"user_id": user_id, "job_id": job_id},
        {"$set": {"status": "applied"}},
    )
    
    return {
        "success": True,
        "message": "Application submitted! Redirecting to company careers page.",
        "apply_url": job.get("apply_url", "#"),
        "credits_deducted": 10,
        "new_credits": credits - 10
    }

# ========================
# CREDITS ROUTES
# ========================

@app.get("/api/credits")
async def get_credits(current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    user = current_user
    
    # Get credit history
    history = await db.credits_ledger.find({"user_id": user_id}).sort("created_at", -1).limit(10).to_list(None)
    
    credits = user.get("credits", 1000)
    used = 1000 - credits
    
    return {
        "credits": credits,
        "total": 1000,
        "used": max(0, used),
        "history": [serialize_doc(h) for h in history],
        "breakdown": {
            "resume_optimization": 120,
            "job_applications": min(80, max(0, used - 120)),
            "ai_insights": 35,
            "career_path": 15,
            "others": 8
        }
    }

@app.post("/api/credits/spend")
async def spend_credits(data: SpendCredits, current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    user = current_user
    
    credits = user.get("credits", 0)
    if credits < data.amount:
        raise HTTPException(status_code=400, detail=f"Insufficient credits. Have {credits}, need {data.amount}")
    
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$inc": {"credits": -data.amount}}
    )
    
    await db.credits_ledger.insert_one({
        "user_id": user_id,
        "delta": -data.amount,
        "reason": data.reason,
        "created_at": datetime.utcnow()
    })
    
    return {
        "success": True,
        "credits_spent": data.amount,
        "new_balance": credits - data.amount
    }

@app.post("/api/credits/add")
async def add_credits(amount: int = 100, current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$inc": {"credits": amount}}
    )
    
    await db.credits_ledger.insert_one({
        "user_id": user_id,
        "delta": amount,
        "reason": "Referral bonus",
        "created_at": datetime.utcnow()
    })
    
    user = await db.users.find_one({"_id": current_user["_id"]})
    return {"success": True, "credits_added": amount, "new_balance": user.get("credits", 1000)}

# ========================
# AI CAREER COACH ROUTES
# ========================

@app.post("/api/coach/chat")
async def coach_chat(data: ChatMessage, current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    
    # Get user profile for context
    profile = await db.profiles.find_one({"user_id": user_id})
    user_name = current_user.get("full_name", "").split(" ")[0]
    
    profile_context = ""
    if profile:
        skills = ", ".join(profile.get("skills", [])[:5])
        role = profile.get("current_role", "")
        exp = profile.get("years_experience", 0)
        profile_context = f"\nUser profile: {user_name}, {role}, {exp} years experience, skills: {skills}"
    
    system_msg = f"""You are CareerVibe's AI Career Coach. You help professionals with career guidance, 
job matching insights, skill development, and career growth. Be concise, helpful, and actionable.
When suggesting career paths, include 3 specific options with realistic salary ranges.
Always be encouraging and specific.{profile_context}"""
    
    # Get/create session
    session_id = data.session_id or f"coach-{user_id}"
    
    from emergentintegrations.llm.chat import LlmChat, UserMessage as LlmUserMessage
    
    # Get chat history
    history = await db.coach_messages.find(
        {"user_id": user_id, "session_id": session_id}
    ).sort("created_at", 1).to_list(50)
    
    # Build conversation history for context
    history_text = ""
    for msg in history[-6:]:  # Last 6 messages for context
        role = "User" if msg["role"] == "user" else "Assistant"
        history_text += f"{role}: {msg['content']}\n"
    
    # Prepare message with context
    full_message = data.message
    if history_text:
        full_message = f"Previous conversation:\n{history_text}\n\nCurrent message: {data.message}"
    
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"coach-{user_id}-{session_id}",
        system_message=system_msg
    ).with_model("gemini", "gemini-2.5-flash")
    
    lm_message = LlmUserMessage(text=full_message)
    response = await chat.send_message(lm_message)
    
    now = datetime.utcnow()
    
    # Save user message
    await db.coach_messages.insert_one({
        "user_id": user_id,
        "session_id": session_id,
        "role": "user",
        "content": data.message,
        "created_at": now
    })
    
    # Save assistant message
    await db.coach_messages.insert_one({
        "user_id": user_id,
        "session_id": session_id,
        "role": "assistant",
        "content": response,
        "created_at": datetime.utcnow()
    })
    
    # Update questions count
    questions_today = await db.coach_messages.count_documents({
        "user_id": user_id,
        "role": "user",
        "created_at": {"$gte": datetime.utcnow().replace(hour=0, minute=0, second=0)}
    })
    
    return {
        "response": response,
        "session_id": session_id,
        "questions_today": questions_today,
        "questions_limit": 10
    }

@app.get("/api/coach/messages")
async def get_coach_messages(
    session_id: Optional[str] = None,
    current_user=Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    
    query = {"user_id": user_id}
    if session_id:
        query["session_id"] = session_id
    
    messages = await db.coach_messages.find(query).sort("created_at", 1).to_list(100)
    
    return {"messages": [serialize_doc(m) for m in messages]}

# ========================
# CAREER PATH ROUTES
# ========================

@app.get("/api/career-path")
async def get_career_path(current_user=Depends(get_current_user)):
    user_id = str(current_user["_id"])
    
    profile = await db.profiles.find_one({"user_id": user_id})
    target_role = current_user.get("target_role", "")
    current_role = profile.get("current_role", "") if profile else ""
    
    # Determine which career path to use
    current_lower = current_role.lower()
    if any(word in current_lower for word in ["product", "pm", "manager"]):
        path = CAREER_PATHS["product"]
    elif any(word in current_lower for word in ["data", "analyst", "scientist"]):
        path = CAREER_PATHS["data"]
    else:
        path = CAREER_PATHS["operations"]
    
    # If user has a saved target role, update the last step
    if target_role:
        path = dict(path)
        steps = list(path["steps"])
        if steps:
            steps[-1] = dict(steps[-1])
            steps[-1]["role"] = target_role
        path["steps"] = steps
        path["target"] = target_role
    
    return {
        "current_role": current_role or path["current"],
        "target_role": target_role or path["target"],
        "path": path
    }

@app.put("/api/career-path/target-role")
async def update_target_role(
    target_role: str = Form(...),
    current_user=Depends(get_current_user)
):
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$set": {"target_role": target_role}}
    )
    
    return {"success": True, "target_role": target_role}

# ========================
# COURSES ROUTES
# ========================

@app.get("/api/courses")
async def get_courses(current_user=Depends(get_current_user)):
    return {"courses": LEARNING_COURSES}

# ========================
# HEALTH CHECK
# ========================

@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "CareerVibe API"}

@app.get("/")
async def root():
    return {"message": "CareerVibe API v1.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
