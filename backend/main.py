from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests
import os
from dotenv import load_dotenv
load_dotenv()

app = FastAPI(
    title="AI Local Newspaper API",
    description="Backend API for location-based multilingual news",
    version="1.0.0"
)
def summarize_news(description: str):
    if not description:
        return "No summary available."

    sentences = description.split(".")

    summary = ". ".join(
        sentence.strip()
        for sentence in sentences[:2]
        if sentence.strip()
    )

    return summary + ("." if summary else "")
# Allow communication with React frontend
# Allow communication with React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to AI Local Newspaper API!",
        "status": "Backend is running successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
@app.get("/news")
def get_news(
    city: str = Query(default="Andhra Pradesh"),
    language: str = Query(default="te")
):
    supported_languages = {
        "en": "English",
        "bn": "Bengali",
        "hi": "Hindi",
        "ml": "Malayalam",
        "mr": "Marathi",
        "pa": "Punjabi",
        "ta": "Tamil",
        "te": "Telugu"
    }

    if language not in supported_languages:
        raise HTTPException(
            status_code=400,
            detail="This language is not supported by GNews"
        )

    api_key = os.getenv("GNEWS_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="GNews API key is missing"
        )

    url = "https://gnews.io/api/v4/search"

    params = {
        "q": city,
        "lang": language,
        "country": "in",
        "max": 10,
        "sortby": "publishedAt"
    }

    headers = {
        "X-Api-Key": api_key
    }

    try:
        response = requests.get(
            url,
            params=params,
            headers=headers,
            timeout=15
        )

        response.raise_for_status()
        data = response.json()

        articles = []

        for article in data.get("articles", []):
            articles.append({
                "title": article.get("title"),
                "description": article.get("description"),
                "summary": summarize_news(article.get("description") or ""),
                "time": article.get("publishedAt"),
                "source": article.get("source", {}).get("name"),
                "url": article.get("url"),
                "image": article.get("image")
            })

        return {
            "location": city,
            "language": supported_languages[language],
            "news": articles
        }

    except requests.RequestException:
        raise HTTPException(
            status_code=502,
            detail="Unable to fetch news from GNews"
        )