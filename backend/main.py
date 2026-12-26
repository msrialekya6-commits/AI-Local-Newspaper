
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Local Newspaper API",
    description="Backend API for location-based multilingual news",
    version="1.0.0"
)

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

from fastapi import Query

@app.get("/news")
def get_news(city: str = Query(default="Guntur")):
    city_news = {
        "Guntur": [
            {
                "title": "Guntur Local News",
                "description": "Latest sample updates from Guntur city."
            },
            {
                "title": "Guntur Education News",
                "description": "Sample education updates from Guntur."
            }
        ],
        "Vijayawada": [
            {
                "title": "Vijayawada Local News",
                "description": "Latest sample updates from Vijayawada."
            },
            {
                "title": "Vijayawada Education News",
                "description": "Sample education updates from Vijayawada."
            }
        ],
        "Hyderabad": [
            {
                "title": "Hyderabad Local News",
                "description": "Latest sample updates from Hyderabad."
            },
            {
                "title": "Hyderabad Education News",
                "description": "Sample education updates from Hyderabad."
            }
        ]
    }

    selected_news = city_news.get(city, [
        {
            "title": f"{city} Local News",
            "description": f"Sample local updates for {city}."
        }
    ])

    return {
        "location": city,
        "language": "Telugu",
        "news": selected_news
    }

