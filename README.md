
# Hello News AI – Local Multilingual Newspaper

## Project Overview

Hello News AI is a location-based multilingual newspaper application that helps users access local news based on their selected state or city.

Users can search for a location, fetch news articles, choose a supported language, and read news summaries through a simple and responsive interface.

The project combines React, TypeScript, Python, FastAPI, and the GNews API.

## Features

### Implemented Features
- **Location-based news search:** Search for news using a city or state name.
- **Multilingual news selection:** Select from eight supported languages: English, Bengali, Hindi, Malayalam, Marathi, Punjabi, Tamil, and Telugu.
- **Live API integration:** Fetch news articles using the GNews API.
- **News display:** Display article headlines, descriptions, publication dates, images, and source links.
- **News summarization:** Generate basic extractive summaries by selecting the first two sentences of an article description.
- **Backend connectivity:** Connect the React frontend with the FastAPI backend.
- **Responsive newspaper interface:** Browse news through a clean user interface.

### Future Enhancements
- Generative AI-powered news summarization.
- Translation of articles into additional Indian languages.
- Improved city-level news relevance.
- News categorization using AI.
- User authentication and personalized news feeds.
- Trending news and notifications.
- Cloud deployment.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Frontend programming |
| HTML and CSS | Structure and styling |
| Python | Backend programming |
| FastAPI | REST API development |
| GNews API | News aggregation |
| Requests | API communication |
| python-dotenv | Environment variable management |
| Git and GitHub | Version control |

## Project Structure

```text
AI-Local-Newspaper/
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── main.py
│   ├── .env
│   └── venv/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/msrialekya6-commits/AI-Local-Newspaper.git
cd AI-Local-Newspaper
```

### 2. Set up the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the frontend at:

http://localhost:5173

### 3. Set up the backend

Open another terminal:

```bash
cd backend
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install fastapi "uvicorn[standard]" requests python-dotenv
```

### 4. Configure the API key

Create a `.env` file inside the backend folder:

```env
GNEWS_API_KEY=your_gnews_api_key
```

Replace the placeholder with your own GNews API key.

**Important:** Never upload your actual `.env` file or API key to GitHub.

### 5. Run the backend

```bash
python -m uvicorn main:app --reload
```

Backend URL:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/health` | Check backend status |
| GET | `/news` | Fetch location-based news |

Example:

```text
http://127.0.0.1:8000/news?city=Guntur&language=te
```

## How It Works

1. The user enters a city or selects a state.
2. The user chooses a supported language.
3. The React frontend sends a request to the FastAPI backend.
4. The backend communicates with the GNews API.
5. News articles are retrieved and processed.
6. Basic summaries are generated from article descriptions.
7. The frontend displays the news articles and summaries.

## Important Notes

- News availability depends on the GNews API and its subscription plan.
- The free GNews plan may have a publication delay.
- The current summarization method is extractive, not a generative AI model.
- City-based results depend on the news provider's search relevance.

## Author

**Sri Alekya**

## Project Status

Currently under development. Core frontend and backend integration, location-based news fetching, supported language selection, and basic news summarization have been implemented.

