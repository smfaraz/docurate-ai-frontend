# backend/services/database.py
from sqlalchemy import create_engine, Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import sessionmaker, declarative_base, relationship
from sqlalchemy.exc import SQLAlchemyError
from core.config import DATABASE_URL # <--- Fixed
import uuid

# Setup SQLAlchemy engine and session
try:
    engine = create_engine(DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    Base = declarative_base()
except SQLAlchemyError as e:
    print(f"Error connecting to the database: {e}")
    # Exit or handle gracefully if the DB connection fails on startup
    exit(1)


# --- ORM Models ---
def generate_uuid():
    return str(uuid.uuid4())

class Submission(Base):
    """
    Represents a single run/submission record.
    """
    __tablename__ = "submissions"
    id = Column(String, primary_key=True, default=generate_uuid)
    document_url = Column(String, nullable=False)
    
    # Relationship to link to the questions and answers
    qas = relationship("QuestionAnswer", back_populates="submission", cascade="all, delete-orphan")


class QuestionAnswer(Base):
    """
    Represents a single question and its generated answer, linked to a submission.
    """
    __tablename__ = "question_answers"
    id = Column(Integer, primary_key=True, index=True)
    submission_id = Column(String, ForeignKey("submissions.id"), nullable=False)
    question = Column(Text, nullable=False)
    answer = Column(Text, nullable=False)

    submission = relationship("Submission", back_populates="qas")

# Create a dependency to get a DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def create_tables():
    """Utility function to create database tables."""
    try:
        Base.metadata.create_all(bind=engine)
        print("Database tables created successfully.")
    except Exception as e:
        print(f"Error creating database tables: {e}")