# backend/api/hackrx_router.py
import uuid
from fastapi import APIRouter, Depends, HTTPException, status, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from typing import List

from core.models import RunRequest, RunResponse
from core.config import API_BEARER_TOKEN
from services import document_processor, llm_service, database

router = APIRouter()
security = HTTPBearer()

# --- THIS IS THE MISSING FUNCTION ---
def verify_token(credentials: HTTPAuthorizationCredentials = Security(security)):
    """Dependency to verify the static bearer token."""
    if credentials.scheme != "Bearer" or credentials.credentials != API_BEARER_TOKEN:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing authentication token",
        )
    return credentials.credentials
# --- END OF MISSING FUNCTION ---


@router.post("/hackrx/run", response_model=RunResponse, dependencies=[Depends(verify_token)])
async def run_submission(request: RunRequest, db: Session = Depends(database.get_db)):
    print("\n--- [START] New MULTIMODAL Submission Received ---")
    run_id = str(uuid.uuid4())

    try:
        # 1. Convert entire document to images
        print(f"[1/3] Processing document from: {request.documents}")
        pages_as_images = document_processor.get_document_pages_as_images(str(request.documents))
        
        # 2. Get all answers in a single API call
        print("[2/3] Analyzing images and questions with Gemini 1.5 Pro...")
        final_answers = llm_service.get_multimodal_answers(pages_as_images, request.questions)
        
        # 3. Log the results to the database
        print("[3/3] Saving submission record to DB.")
        submission = database.Submission(id=run_id, document_url=str(request.documents))
        db.add(submission)
        
        for question, answer in zip(request.questions, final_answers):
            qa_record = database.QuestionAnswer(submission_id=run_id, question=question, answer=answer)
            db.add(qa_record)
        
        db.commit()
        print("--- [END] Submission Processed Successfully ---")
        return RunResponse(answers=final_answers)

    except Exception as e:
        print(f"!!! CRITICAL ERROR: {e}")
        db.rollback()
        raise HTTPException(status_code=500, detail=f"An internal error occurred: {str(e)}")