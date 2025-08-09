# backend/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import hackrx_router
from services.database import create_tables

app = FastAPI(
    title="LLM-Powered Intelligent Query–Retrieval System",
    description="Backend service for HackRx 6.0.",
    version="1.0.0"
)

# --- CORS BLOCK ---
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# --- END OF CORS BLOCK ---

# --- THIS IS THE CRITICAL LINE THAT WAS COMMENTED OUT ---
# It tells FastAPI to include all the endpoints from your hackrx_router.py file.
app.include_router(hackrx_router.router, prefix="/api/v1", tags=["Submissions"])
# --- END OF CRITICAL LINE ---

@app.on_event("startup")
def on_startup():
    print("Application starting up... Attempting to create tables.")
    try:
        create_tables()
        print("Table creation check complete.")
    except Exception as e:
        print(f"!!! Could not connect to DB on startup to create tables: {e}")
        print("!!! The application will continue, but DB operations might fail.")

@app.get("/", tags=["Health Check"])
def read_root():
    """Root endpoint for health checks."""
    return {"status": "ok", "message": "Welcome to the LLM-Powered Intelligent Query–Retrieval System!"}