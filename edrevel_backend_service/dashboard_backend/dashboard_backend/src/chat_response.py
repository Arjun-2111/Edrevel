from src.llm import LLM
from src.memory import Memory, SessionManager
from src.tools import Tool, execute_python,EXECUTE_PYTHON_TOOL
from src.prompt import SUPER_AGENT
from src.agent import Agent

from typing import List, Literal
from pydantic import BaseModel, Field
import json


ActiveSkill = Literal[
    "Skills Intelligence",
    "Compliance",
    "Readiness",
    "People",
    "Programs",
]

LineFilter = Literal[
    "All lines",
    "Line 1",
    "Line 2",
    "Line 3",
    "Line 4",
]

RoleFilter = Literal[
    "All",
    "Production Operator",
    "Maintenance Technician",
    "Quality Inspector",
    "Safety Supervisor",
]

SkillFocus = Literal[
    "Machine Safety",
    "Quality Control",
    "Preventive Maintenance",
    "Compliance",
]

PeriodFilter = Literal[
    "This quarter",
    "30 days",
    "12 months",
]


class Filters(BaseModel):
    line: LineFilter | None = None
    role: RoleFilter | None = None
    skill_focus: SkillFocus | None = None
    period: PeriodFilter | None = None


class Context(BaseModel):
    activeSkills: List[ActiveSkill] = Field(
        default_factory=list,
        description="Enabled intelligence modules.",
    )
    filters: Filters = Field(default_factory=Filters)
    conversationId: str 


class ChatRequest(BaseModel):
    question: str
    context: Context
    


llm = LLM()
session_manager = SessionManager()
python_tool = Tool(tool_function=execute_python,tool_schema=EXECUTE_PYTHON_TOOL)



def get_chat_response(request:ChatRequest):
    try:

        if session_manager.is_session_present(request.context.conversationId):
            agent = session_manager.get_agent(request.context.conversationId)
        else:
            agent = Agent(
                name="Command Center",
                system=SUPER_AGENT.format(context=request.model_dump()),
                tools=[python_tool],
                llm=llm
            )

        response = agent.run(
            query=request.question
        )
        response = json.loads(response)
        return response

    except Exception as e:
        print(e)
        return {
            "answerType": "text",
            "naturalLanguage": "Facing some internal issue",
            "assumptions": [],
            "visualizations": [],
            "people": [],
            "kpis": [],
            "suggestedActions": [],
            "evidence": []
        }
    

