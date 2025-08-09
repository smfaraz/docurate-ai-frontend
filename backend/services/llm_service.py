# backend/services/llm_service.py
import google.generativeai as genai
from core.config import GOOGLE_API_KEY
from typing import List
from PIL import Image

# Configure the Gemini API client
genai.configure(api_key=GOOGLE_API_KEY)

# --- THIS IS THE CHANGE ---
# Use the faster, more efficient Flash model to stay within the free tier limits.
MULTIMODAL_MODEL = "gemini-1.5-flash-latest" 
# --- END OF CHANGE ---

def get_multimodal_answers(pages_as_images: List[Image.Image], questions: List[str]) -> List[str]:
    """
    Answers a list of questions based on a list of document page images.
    It sends all pages and all questions in a single, powerful API call.
    """
    print(f"      -> Sending images and questions to Gemini 1.5 Flash...") # Updated log message
    
    prompt_parts = [
        "You are an expert document analyst. Analyze the following document images and answer the questions that follow with maximum accuracy. Extract the information directly as seen in the images.",
    ]
    
    prompt_parts.extend(pages_as_images)
    
    questions_text = "\n".join([f"{i+1}. {q}" for i, q in enumerate(questions)])
    prompt_parts.append(f"\n--- QUESTIONS ---\nPlease answer the following questions based on the images provided:\n{questions_text}\n\nProvide the answers in a numbered list format corresponding to the questions.")

    try:
        model = genai.GenerativeModel(MULTIMODAL_MODEL)
        response = model.generate_content(prompt_parts)
        
        raw_answers = response.text.strip().split('\n')
        
        cleaned_answers = []
        for ans in raw_answers:
            if "." in ans:
                # Handle cases like "1. The answer is..."
                cleaned_answers.append(ans.split('.', 1)[1].strip())
            else:
                cleaned_answers.append(ans.strip())
        
        while len(cleaned_answers) < len(questions):
            cleaned_answers.append("No answer generated.")
            
        return cleaned_answers

    except Exception as e:
        print(f"!!! Error generating answer from Gemini 1.5 Flash: {e}") # Updated log message
        raise