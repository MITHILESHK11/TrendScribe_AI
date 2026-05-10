from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agents.zen_orchestrator import orchestrator

app = FastAPI(title="TrendScribe AI Backend")

# Allow CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    query: str

@app.get("/health")
def health_check():
    from agents.zen_orchestrator import APIFY_API_TOKEN, GEMINI_API_KEY
    return {
        "status": "online",
        "keys_found": {
            "gemini": bool(GEMINI_API_KEY),
            "apify": bool(APIFY_API_TOKEN)
        },
        "gemini_key_preview": f"{GEMINI_API_KEY[:4]}...{GEMINI_API_KEY[-4:]}" if GEMINI_API_KEY else "MISSING"
    }

@app.post("/api/analyze")
def analyze_trend(request: QueryRequest):
    try:
        # This is where Zen agents and MCP will be triggered
        result = orchestrator.process_query(request.query)
        return {
            "status": "success",
            "message": f"Analyzing trend for: {request.query}",
            "data": result
        }
    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }

