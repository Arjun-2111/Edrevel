from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from typing import List, Literal
from pydantic import BaseModel, Field

from src.data import get_readiness_snapshot
from src.chat_response import get_chat_response,ChatRequest

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.post("/v1/query/resolve")
def process_chat(request:ChatRequest):
    response = get_chat_response(request=request)
    return response

@app.get("/v1/readiness/snapshot")
def readiness_snapshot():
    return get_readiness_snapshot()

@app.get("/health")
def return_health():
    return {"status": "OK"}

if __name__ == "__main__":
    uvicorn.run(app,host="0.0.0.0",port=8000)   