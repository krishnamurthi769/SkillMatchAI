from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from database import db

app = FastAPI()

# Allow frontend (React) requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    skills: List[str]
    job_description: str
    projects: Optional[str] = None
    transcript: Optional[str] = None

@app.post("/analyze")
async def analyze(request: AnalyzeRequest):
    # Mocked response (instead of OpenAI call)
    response = {
        "skill_gaps": ["React.js", "API Integration", "Database Design"],
        "micro_projects": [
            "Build a Weather Dashboard using React + OpenWeather API",
            "Create a Task Manager App with FastAPI backend"
        ],
        "resume_bullets": [
            "Developed a React-based dashboard to visualize API data with real-time updates.",
            "Built and deployed a FastAPI backend for project tracking with user authentication."
        ]
    }
    
    # Log the analysis to database
    db.log_analysis(request.dict(), response)
    
    return response

@app.get("/")
async def root():
    return {"message": "Skills-to-Job Pathfinder API"}

@app.get("/recent-analyses")
async def recent_analyses(limit: int = 10):
    return db.get_recent_analyses(limit)