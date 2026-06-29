# Edrevel Backend Service

FastAPI backend for the Edrevel Command Center assessment. It loads the synthetic workforce dataset into memory, exposes chat/readiness endpoints, and uses an OpenAI-compatible LLM with tool calling to answer workforce questions.

## Tech Stack

- Python
- FastAPI
- Uvicorn
- Pandas/Numpy
- OpenAI-compatible chat completions API
- `python-dotenv` for local environment variables

## Environment Variables

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Set placeholders to real local values:

```env
MODEL_NAME="your-openai-compatible-model"
BASE_URL="https://your-llm-provider.example.com/v1"
API_KEY="your-api-key-here"
```

Do not commit real API keys, private model endpoints, or hosted credentials.

## Install

```bash
python -m venv backend_env
backend_env\Scripts\activate
pip install -r requirements.txt
```

## Run

```bash
python api_backend.py
```

The service starts on:

```text
http://localhost:8000
```

## Data Loading

The backend loads:

```text
src/json_data/command_center_synthetic_dataset.json
```

`src/data.py` converts the JSON payload into in-memory Pandas DataFrames:

- `workers_df`
- `skill_gaps_summary_df`
- `role_profiles_df`
- `skill_taxonomy_df`
- `assessments_df`
- `certifications_df`
- `learning_history_df`
- `program_catalog_df`

No database is required.

## Endpoints

### Health

```bash
curl http://localhost:8000/health
```

### Query Resolve

```bash
curl -X POST http://localhost:8000/v1/query/resolve ^
  -H "Content-Type: application/json" ^
  -d "{\"question\":\"How many workers are job-ready now?\",\"context\":{\"activeSkills\":[\"Skills Intelligence\",\"Readiness\"],\"conversationId\":\"demo-1\",\"filters\":{}}}"
```

### Readiness Snapshot

```bash
curl http://localhost:8000/v1/readiness/snapshot
```

## Response Contract

The chat endpoint returns JSON shaped for the frontend:

```json
{
  "answerType": "text | people_list | chart | kpi_cards | mixed | clarification",
  "naturalLanguage": "Concise answer for the user.",
  "assumptions": [],
  "visualizations": [],
  "people": [],
  "kpis": [],
  "suggestedActions": [],
  "evidence": []
}
```

## Function Calling Flow

1. `src/prompt.py` instructs the assistant to answer only from the loaded workforce data.
2. `src/tools.py` exposes `execute_python` as an LLM-callable tool.
3. The LLM generates Pandas code that assigns the final value to `result`.
4. The backend executes the tool against the in-memory DataFrames.
5. The tool result is returned to the LLM.
6. The LLM produces final structured JSON for the frontend.

This is an OpenAI-compatible function-calling flow, configured by `MODEL_NAME`, `BASE_URL`, and `API_KEY`.

## Known Limitations

- The current implementation uses a single flexible dataframe tool instead of separate named tool functions like `get_skill_gaps`.
- `/metadata` and additional REST data endpoints can be added if needed.
- Tool execution is intended for the assessment's trusted local demo context.
