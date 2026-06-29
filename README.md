# Edrevel Command Center

Edrevel Command Center is a workforce skills intelligence demo built for the candidate assessment. It includes a FastAPI backend that loads the synthetic workforce dataset into memory and a React/Vite frontend that renders natural-language answers, KPI cards, people lists, and chart responses in the Command Center chat UI.

## Project Structure

```text
edrevel/
  edrevel_backend_service/
    dashboard_backend/
      dashboard_backend/
        api_backend.py
        requirements.txt
        .env.example
        src/
        data/
  edrevel_frontend/
    edrevel---skills-intelligence/
      package.json
      .env.example
      src/
```

## Architecture

- Backend: FastAPI service with CORS enabled for local frontend development.
- Data: Synthetic JSON is loaded into memory at startup and converted into Pandas DataFrames.
- LLM: OpenAI-compatible chat completions client configured through environment variables.
- Tool calling: The LLM calls an `execute_python` tool to query preloaded DataFrames, then returns a structured JSON answer.
- Frontend: React/Vite app calls the backend, maps the response contract, and renders text, KPI cards, people rows, assumptions/evidence, and chart cards.

## Environment

Do not commit real API keys or hosted model URLs. Use the example files as templates:

```bash
cp edrevel_backend_service/dashboard_backend/dashboard_backend/.env.example edrevel_backend_service/dashboard_backend/dashboard_backend/.env
cp edrevel_frontend/edrevel---skills-intelligence/.env.example edrevel_frontend/edrevel---skills-intelligence/.env
```

Backend variables:

```env
MODEL_NAME="your-openai-compatible-model"
BASE_URL="https://your-llm-provider.example.com/v1"
API_KEY="your-api-key-here"
```

Frontend variable:

```env
VITE_BACKEND_URL="http://localhost:8000"
```

## Run Backend

```bash
cd edrevel_backend_service/dashboard_backend/dashboard_backend
python -m venv backend_env
backend_env\Scripts\activate
pip install -r requirements.txt
python api_backend.py
```

Backend runs on `http://localhost:8000`.

## Run Frontend

```bash
cd edrevel_frontend/edrevel---skills-intelligence
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.

## Useful Endpoints

- `GET /health`
- `POST /v1/query/resolve`
- `GET /v1/readiness/snapshot`

Example:

```bash
curl -X POST http://localhost:8000/v1/query/resolve ^
  -H "Content-Type: application/json" ^
  -d "{\"question\":\"Who on Line 4 isn't compliant on Machine Safety?\",\"context\":{\"activeSkills\":[\"Skills Intelligence\",\"Compliance\",\"Readiness\",\"People\"],\"conversationId\":\"demo-1\",\"filters\":{}}}"
```

## Example Questions

- Where are our biggest skill gaps right now?
- Who on Line 4 isn't compliant on Machine Safety?
- Who's ready to advance to Maintenance Technician?
- Show readiness by role.
- What program should we assign for Preventive Maintenance?
- Tell me about Marcus Reed.
- Who is ready?
- How many workers are job-ready now?

## Known Limitations

- The backend currently exposes the assessment flow under `/v1/query/resolve` instead of `/chat`.
- The LLM tool layer uses one flexible Pandas execution tool rather than separate named functions for every data service.
- Conversation agents are constructed per request unless session persistence is extended.
- The frontend is optimized for the provided Command Center visual style, not a full production dashboard.
