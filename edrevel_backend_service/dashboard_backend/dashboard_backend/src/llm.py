from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()


BASE_URL = os.getenv("BASE_URL")
API_KEY = os.getenv("API_KEY")
MODEL_NAME = os.getenv("MODEL_NAME")


''' VLLM LLM class '''

class LLM:

    def __init__(self):
        self.client = OpenAI(
            api_key=API_KEY,
            base_url=BASE_URL
        )
        self.model_name = MODEL_NAME

    def run(self, messages, tools):
        resp = self.client.chat.completions.create(
            model=self.model_name,
            messages=messages,
            max_tokens=4096,
            temperature=0.01,
            stream=False,
            reasoning_effort="low",
            tools=tools,

        ).model_dump()

        return {
            "content": resp["choices"][0]["message"].get("content"),
            "tool_calls": resp["choices"][0]["message"].get("tool_calls"),
            "reasoning": resp["choices"][0]["message"].get("reasoning")
        }



