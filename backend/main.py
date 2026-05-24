import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv(dotenv_path=".env")

print(os.getenv("AIzaSyBLdG6OUJr9A6j3sZ4puPdzwstgZlGNFyw"))
genai.configure(
    api_key=os.getenv("AIzaSyBLdG6OUJr9A6j3sZ4puPdzwstgZlGNFyw")
)

model = genai.GenerativeModel("gemini-1.5-flash")

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    query: str

@app.get("/")
def root():
    return {
        "message": "QueryPilot AI Backend Running"
    }

@app.post("/analyze")
def analyze_query(request: QueryRequest):

    query = request.query
    lowered = query.lower()

    efficiency = 95
    latency = "120ms"
    risk = "Low"

    issues = []
    execution_flow = []
    optimized_query = query

    # SELECT *
    if "select *" in lowered:
        efficiency -= 20
        latency = "900ms"
        risk = "Medium"

        issues.append({
            "title": "SELECT * Detected",
            "description": "Explicit column selection improves efficiency."
        })

        optimized_query = optimized_query.replace(
            "SELECT *",
            "SELECT id, email"
        )

        execution_flow.append("COLUMN SCAN")

    # wildcard LIKE
    if "like '%" in lowered:
        efficiency -= 25
        latency = "1.8s"
        risk = "Critical"

        issues.append({
            "title": "Wildcard LIKE Usage",
            "description": "Leading wildcard prevents index usage."
        })

        optimized_query = optimized_query.replace(
            "%gmail%",
            "gmail%"
        )

        execution_flow.append("FULL TABLE SCAN")

    # JOIN count
    join_count = lowered.count("join")

    if join_count >= 2:
        efficiency -= 15

        issues.append({
            "title": "High JOIN Complexity",
            "description": f"{join_count} JOIN operations detected."
        })

        execution_flow.append("HASH JOIN")

    # missing WHERE
    if "where" not in lowered:
        efficiency -= 15

        issues.append({
            "title": "Missing WHERE Clause",
            "description": "Query may scan entire dataset."
        })

        execution_flow.append("SEQUENTIAL SCAN")

    # ORDER BY
    if "order by" in lowered:
        efficiency -= 10

        issues.append({
            "title": "ORDER BY Sorting Cost",
            "description": "Sorting cost increases significantly at scale."
        })

        execution_flow.append("SORT OPERATION")

    # clamp
    efficiency = max(efficiency, 15)

    # scale prediction
    if efficiency >= 80:
        scale_prediction = {
            "10K rows": "Fast",
            "1M rows": "Stable",
            "10M rows": "Moderate degradation"
        }

    elif efficiency >= 50:
        scale_prediction = {
            "10K rows": "Stable",
            "1M rows": "Slow",
            "10M rows": "High latency"
        }

    else:
        scale_prediction = {
            "10K rows": "Moderate",
            "1M rows": "Very Slow",
            "10M rows": "Critical bottleneck"
        }

    if not execution_flow:
        execution_flow = [
            "INDEX SEEK",
            "OPTIMIZED EXECUTION"
        ]

    prompt = f"""
You are a SQL optimization assistant.

    Analyze this SQL query:

    {query}

    Provide:
    1. Recommended indexing strategies
    2. Optimization suggestions
    3. Scalability concerns

    Keep response concise and developer-focused.
    """

    try:
        ai_response = model.generate_content(prompt)
        ai_text = ai_response.text
    except Exception as e:
        ai_text = f"AI recommendation unavailable: {str(e)}"

    return {
        "risk_level": risk,
        "efficiency_score": efficiency,
        "latency_estimate": latency,
        "issues": issues,
        "optimized_query": optimized_query,
        "execution_flow": execution_flow,
        "scale_prediction": scale_prediction,
        "ai_recommendation": ai_text
    }