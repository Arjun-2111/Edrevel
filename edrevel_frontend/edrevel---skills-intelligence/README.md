# Edrevel Command Center Frontend

React/Vite frontend for the Edrevel Command Center assessment. The UI keeps the provided Command Center chat style and calls the backend for LLM-driven workforce answers.

## Features

- Chat input connected to the backend query endpoint.
- Dynamic rendering for text answers, KPI cards, people lists, and bar chart visualizations.
- Readiness snapshot metrics loaded from the backend.
- Filter context sent with user questions.
- Assumptions and evidence shown in the inspector pane.

## Environment

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Set the backend URL:

```env
VITE_BACKEND_URL="http://localhost:8000"
```

No LLM keys are required in the frontend. LLM configuration belongs only in the backend `.env`.

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

The app runs on:

```text
http://localhost:3000
```

## Build

```bash
npm run build
```

## Type Check

```bash
npm run lint
```

## Backend Calls

The frontend uses `VITE_BACKEND_URL` and calls:

- `GET /health`
- `GET /v1/readiness/snapshot`
- `POST /v1/query/resolve`

The query payload includes the user question, active intelligence skills, `conversationId`, and active filters when enabled.

## Rendered Response Fields

- `naturalLanguage` -> chat answer text
- `kpis` -> KPI cards
- `visualizations` -> chart cards with title, axis labels, and bars
- `people` -> worker/person rows
- `assumptions` and `evidence` -> inspector pane
- `suggestedActions` -> available for action rendering

## Notes

- Keep `.env` local and do not commit real endpoints or secrets.
- The frontend expects the backend response contract documented in the root/backend README.
