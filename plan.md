# CareerVibe — plan.md

## 1) Objectives
- Deliver an MVP full-stack CareerVibe app (React + Tailwind + FastAPI + MongoDB) with 10+ screens and guarded routing.
- Prove the **core AI workflow** works end-to-end: **resume upload → Gemini parse → structured profile + inferred target roles**.
- Implement AI Career Coach chat using Gemini (Emergent Universal Key).
- Provide realistic mock job data with a clean interface to swap in Adzuna/JSearch later.
- Support credits + saved jobs + basic progress tracking with React Context state.

---

## 2) Implementation Steps

### Phase 1 — Core POC (Gemini Resume Parsing in Isolation)
**User stories**
1. As a user, I can upload a PDF/DOCX resume and get parsed details back in seconds.
2. As a user, I see extracted name, email, phone, skills, experiences, education in a structured JSON.
3. As a user, I can retry parsing if the file is unsupported or extraction fails.
4. As a user, I can provide an optional “target role” hint to improve parsing/normalization.
5. As a developer, I can run a single Python script to validate the Gemini call deterministically.

**Steps**
1. Web research (brief): confirm best-practice prompt structure for **structured JSON** extraction with Gemini + constraints.
2. Create `poc_resume_parse.py`:
   - Load a sample resume file (PDF/DOCX/text).
   - Extract text (pdfplumber / docx2txt).
   - Call Gemini via Emergent Universal Key.
   - Enforce JSON schema in prompt; validate response (pydantic).
3. Iterate prompt + schema until:
   - JSON parses reliably
   - Key fields present (skills, roles, dates where possible)
   - Handles empty/missing sections gracefully
4. Output: finalized prompt + schema + parsing utility functions ready to port into FastAPI.

**Exit gate (must pass before Phase 2)**
- 3 consecutive runs parse successfully with valid JSON on at least 2 different resume samples.

---

### Phase 2 — V1 App Development (Frontend + Backend + DB)
**User stories**
1. As a new user, I can create an account and log in to see my dashboard.
2. As a user, I can complete onboarding (goals + target role) and be routed to the right next step.
3. As a user, I can upload my resume once and immediately unlock job matching and career path.
4. As a user, I can browse AI-matched jobs, save them, and spend credits to view full details.
5. As a user, I can chat with AI Career Coach and get actionable next steps + skill gaps.

**Backend (FastAPI + MongoDB)**
1. Project setup: `backend/` FastAPI app, env config, CORS.
2. Data models (Mongo):
   - `users` (email, password hash, createdAt)
   - `profiles` (userId, name, phone, location, skills, experience, education, targetRole, goals)
   - `resumes` (userId, fileMeta, extractedText?, parsedJson, uploadedAt)
   - `jobs` (mock seed + optional future provider fields)
   - `saved_jobs` (userId, jobId, savedAt)
   - `credits_ledger` (userId, delta, reason, createdAt)
   - `coach_threads/messages` (userId, messages)
3. Core endpoints:
   - Auth-lite for MVP (email/password + JWT) **or** sessionless dev mode if needed for speed (confirm during build).
   - `POST /resume/upload` (multipart) → store file → extract text → Gemini parse → save parsed JSON
   - `GET /me/profile` + `PUT /me/profile`
   - `GET /jobs/match` (uses parsed skills/targetRole; returns scored mock jobs)
   - `POST /jobs/{id}/save` + `GET /jobs/saved`
   - `POST /credits/spend` + `GET /credits/balance`
   - `POST /coach/chat` (Gemini) + `GET /coach/thread`
4. Mock jobs:
   - Seed 50–150 jobs (tech + non-tech) with fields: title, company, location, type, salaryRange, seniority, skills, description.
   - Matching heuristic: skill overlap + title similarity + targetRole boost.
5. Integration structure for Adzuna/JSearch:
   - `providers/job_provider.py` interface
   - `MockProvider` implementation used now
   - stub adapters with env-guarded keys for later.

**Frontend (React + Tailwind + Lucide + Inter)**
1. App shell:
   - Tailwind theme using brand colors (#F97316, #7C3AED, #16A34A, #3D1A00)
   - Sidebar per spec (MAIN/TRACKING/ACCOUNT) + active states
   - Layout responsive (sidebar collapses on mobile)
2. Global state (React Context):
   - `user, resumeUploaded, credits, savedJobs, appliedJobs, targetRole` + derived selectors
3. Routing + guards:
   - Public: Landing, Create Account, Login
   - Protected: Welcome/Goal Selection → onboarding flow
   - Guard rules (examples):
     - If not logged in → redirect to Login
     - If goals not set → Welcome
     - If resume not uploaded → Resume Gate
4. Screens (MVP-complete flows):
   - Landing (includes “Real People. Real Results.” section)
   - Create Account, Login
   - Welcome/Goal Selection
   - Dashboard (next steps + credits + quick links)
   - Career Growth Onboarding (skill self-assessment)
   - Resume Gate (upload + parse results preview)
   - AI Job Match (matched list + filters + save)
   - Find Jobs/Credits (spend credits to unlock full job/contact fields)
   - Career Path (roadmap steps + skill gaps)
   - AI Career Coach (chat UI)
   - Saved Jobs
   - (Optional in V1) Job Alerts placeholder screen
   - Profile + Settings
5. Frontend↔Backend wiring:
   - API client, error handling, loading states
   - Toasts for success/failure

**Phase 2 testing (end-to-end)**
- One full run: signup/login → onboarding → resume upload/parse → job match → save job → spend credits → coach chat.
- Fix routing guard edge cases and data inconsistencies.

---

### Phase 3 — Stabilization + Feature Expansion
**User stories**
1. As a user, I can see why a job matched (top matched skills + gaps).
2. As a user, I can mark a saved job as applied and track status.
3. As a user, I can export my career roadmap as a shareable link/PDF.
4. As a user, I can refine target role and instantly refresh matches + roadmap.
5. As a user, I can set job alerts preferences (role/location) and preview alert results.

**Steps**
1. Improve match explainability + skill-gap visualization.
2. Add applied-jobs tracking + simple pipeline status.
3. Add job alerts model + UI (manual refresh; cron later if needed).
4. Hardening: retries, rate-limit handling, prompt tightening for coach.
5. Testing round + bugfix sprint.

---

### Phase 4 — Optional (Ask Before Doing): Stronger Auth + Provider Integrations
**User stories**
1. As a user, I can reset my password securely.
2. As a user, I can connect real job providers and get fresh listings.
3. As a user, I can control data privacy and delete my resume data.
4. As a user, I can manage multiple resumes/versions.
5. As an admin, I can monitor usage and errors.

**Steps**
- Add production auth hardening, then integrate Adzuna/JSearch via provider adapters.

---

## 3) Next Actions
1. Implement Phase 1 POC script + finalize JSON schema/prompt for resume parsing.
2. Once POC exit gate passes, scaffold FastAPI endpoints and Mongo models.
3. Build React app shell + sidebar + guarded routes.
4. Implement Resume Gate → upload → parse → store → update Context.
5. Implement AI Job Match + Saved Jobs + Credits + Coach chat.

---

## 4) Success Criteria
- POC: resume parsing returns valid structured JSON consistently (exit gate passed).
- V1: end-to-end user journey works without manual DB edits.
- Guards correctly route users through onboarding/resume gate.
- Coach chat responds using Gemini and persists thread.
- Job matching returns realistic results and saving/spending credits updates UI + DB.
- One full automated/manual test run completes with no crashes and clear error states.
