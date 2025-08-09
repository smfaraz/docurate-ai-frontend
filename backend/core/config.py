import os
from dotenv import load_dotenv

load_dotenv()

# Load environment variables
PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
PINECONE_INDEX_NAME = os.getenv("PINECONE_INDEX_NAME", "hackrx-index")
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY") # CORRECT: Using Google Key
DATABASE_URL = os.getenv("DATABASE_URL")
API_BEARER_TOKEN = os.getenv("API_BEARER_TOKEN")

# Validate that all required environment variables are set
if not all([PINECONE_API_KEY, GOOGLE_API_KEY, DATABASE_URL, API_BEARER_TOKEN]):
    raise ValueError("One or more required environment variables are not set. Please check your .env file.")