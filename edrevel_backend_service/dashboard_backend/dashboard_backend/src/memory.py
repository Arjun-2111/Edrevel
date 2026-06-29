from typing import List, Dict, TypedDict, Union
from datetime import datetime


''' Memory class '''

class Memory:

    def __init__(self):
        self.memory = []

    def add_session_messages(self,message:Union[List[dict],dict]):
        if isinstance(message,dict):
            self.memory.append(message)
        elif isinstance(message,List[dict]):
            self.memory.extend(message)
        else:
            raise ValueError


    def get_session_messages(self, num_convo=None):
        if not num_convo:
            return self.memory
        else:
            return self.memory[:1] + self.memory[-num_convo:]

    def clear_session(self):
        self.memory = []


''' Session manager for Agent '''

class SessionManager:

    def __init__(self):
        self.agents = {}  

    def is_session_present(self, session_id):
        return session_id in self.agents

    def create_agent(self, session_id,agent) -> Memory:
        self.agents[session_id] = agent
        return self.agents[session_id]

    def get_agent(self, session_id):
        return self.agents[session_id]


