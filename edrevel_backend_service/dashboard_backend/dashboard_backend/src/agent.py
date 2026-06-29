from src.memory import Memory
import json

''' Agent '''

class Agent:

    def __init__(self, name, system, tools, llm):
        self.name = name

        self.system = [
            {
                "role": "system",
                "content": system
            }
        ]

        self.tools = tools
        self.tools_schema = [tool.tool_schema for tool in tools]
        self.tools_mapping = {
            tool.tool_schema["function"]["name"]: tool
            for tool in tools
        }

        self.llm = llm
        self.memory = Memory()

    def run(self, query):

        self.memory.add_session_messages(
            {
                "role": "user",
                "content": query
            }
        )

        while True:

            messages = self.system + self.memory.get_session_messages()

            llm_response = self.llm.run(
                messages=messages,
                tools=self.tools_schema
            )

            print("\n\nLLM Response: ",json.dumps(llm_response,indent=4),"\n\n")
            if not llm_response["tool_calls"]:

                self.memory.add_session_messages(
                    {
                        "role": "assistant",
                        "content": llm_response["content"]
                    }
                )

                return llm_response["content"]

            for ind,tool_call in enumerate(llm_response["tool_calls"]):

                self.memory.add_session_messages(
                    {
                        "role": "assistant",
                        "tool_calls": [tool_call]
                    }
                )

                tool = self.tools_mapping[
                    tool_call["function"]["name"]
                ]

                tool_response = tool.run(
                    **json.loads(tool_call["function"]["arguments"])
                )
                print("\n\n",f"TOOL{ind+1} Response",json.dumps(tool_response,indent=4),"\n\n")
                self.memory.add_session_messages(
                    {
                        "role": "tool",
                        "tool_call_id": tool_call["id"],
                        "name": tool_call["function"]["name"],
                        "content": json.dumps(tool_response)
                    }
                )
