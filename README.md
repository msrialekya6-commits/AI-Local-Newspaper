# Hello News AI

Hello News AI is a location-based multilingual newspaper. Its first implementation phase is a responsive frontend preview: choose an Indian state to update the newspaper edition name and its suggested language.

## Phase 1: Frontend

The frontend is in [`frontend/`](./frontend/). It includes state selection, a language preference, sample stories, category filters, search, and saved stories. Preferences are stored in the browser. Sample stories are not live news.

To run the frontend locally:

```bash
cd frontend
npm install
npm run dev
```

## Planned phases

1. **Frontend foundation:** Responsive newspaper UI and sample stories.
2. **Backend foundation:** FastAPI, database, authentication, and location services.
3. **News aggregation:** Provider integration and local-news relevance.
4. **AI features:** Translation, summaries, and categorization.
5. **Personalization:** Profiles, preferences, trending news, and notifications.
6. **Production readiness:** Testing, deployment, and project documentation.
