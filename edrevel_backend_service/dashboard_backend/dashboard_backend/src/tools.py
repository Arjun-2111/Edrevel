import pandas as pd
import numpy as np
from typing import Any
from src.data import workers_df,skill_gaps_summary_df


''' TOOL CLASS '''

class Tool():
    
    def __init__(self,tool_schema,tool_function):
        self.tool_schema = tool_schema
        self.tool_function = tool_function

    def run(self,*args,**kwargs):     
        return self.tool_function(*args,**kwargs)


''' EXECUTE PYTHON TOOL SCHEMA '''

EXECUTE_PYTHON_TOOL = {
    "type": "function",
    "function": {
        "name": "execute_python",
        "description": (
            "Execute Python code on preloaded Pandas DataFrames. "
            "The generated code must assign the final output to a variable named result."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "python_code": {
                    "type": "string",
                    "description": "Executable Python code."
                }
            },
            "required": [
                "python_code"
            ]
        }
    }
}



''' EXECUTE PYHTON FUNCTION '''

MAX_ROWS = 10

def execute_python(
    python_code: str,
) -> Any:
    dataframes = {
        "workers_df": workers_df,
        "skill_gaps_summary_df": skill_gaps_summary_df,
    }

    local_scope = {
        **dataframes,
        "pd": pd,
        "np": np
    }
    

    exec(python_code, {}, local_scope)

    result = local_scope.get("result")

    if isinstance(result, pd.DataFrame):
        return {
            "total_records": len(result),
            "returned_records": min(len(result), MAX_ROWS),
            "columns": result.columns.tolist(),
            "data": result.head(MAX_ROWS).to_dict(orient="records")
        }

    elif isinstance(result, pd.Series):
        return {
            "total_records": len(result),
            "returned_records": min(len(result), MAX_ROWS),
            "name": result.name,
            "data": result.head(MAX_ROWS).to_dict()
        }

    elif isinstance(result, np.ndarray):
        return {
            "total_records": len(result),
            "returned_records": min(len(result), MAX_ROWS),
            "data": result[:MAX_ROWS].tolist()
        }

    elif isinstance(result, list):
        return {
            "total_records": len(result),
            "returned_records": min(len(result), MAX_ROWS),
            "data": result[:MAX_ROWS]
        }

    elif isinstance(result, dict):
        return {
            "data": result
        }

    else:
        return {
            "data": result
        }