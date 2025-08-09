from pydantic import BaseModel, HttpUrl
from typing import List

class RunRequest(BaseModel):
    """
    Pydantic model for the incoming request to /hackrx/run.
    Matches the sample request format.
    """
    documents: HttpUrl
    questions: List[str]

class RunResponse(BaseModel):
    """
    Pydantic model for the response from /hackrx/run.
    Matches the sample response format.
    """
    answers: List[str]