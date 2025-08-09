# DocurateAI - Intelligent Document Analysis System

**DocurateAI is a competition-grade, AI-powered system that can visually analyze and answer complex questions about documents, including scanned, image-based, and even handwritten PDFs.**

This repository contains the full source code for the project, which consists of two main parts:
1.  A **React + TypeScript Frontend** for a polished user experience.
2.  A **Python + FastAPI Backend** that serves a powerful, multimodal AI pipeline.

---

## Key Features

-   **State-of-the-Art Multimodal AI:** Leverages Google's `gemini-1.5-flash` to visually analyze document pages, understanding layout, text, and even handwritten formulas without traditional OCR.
-   **Multi-Format Document Support:** The backend is architected to handle PDFs, DOCX, and can be extended to other formats.
-   **API-First Design:** A robust FastAPI backend serves a secure, production-ready API endpoint (`/api/v1/hackrx/run`).
-   **Database Auditing:** All submissions and their results are logged to a PostgreSQL database for traceability.
-   **Interactive Frontend:** A sleek and responsive user interface built with React, TypeScript, and Tailwind CSS provides a live demonstration of the system's capabilities.

---

## Tech Stack

| Category                  | Technology                               |
| ------------------------- | ---------------------------------------- |
| **Frontend**              | React, TypeScript, Vite, Tailwind CSS    |
| **Backend**               | FastAPI (Python)                         |
| **Multimodal AI Model**   | Google Gemini 1.5 Flash                  |
| **Database**              | PostgreSQL                               |
| **PDF/Image Processing**  | `pdf2image`, Pillow                      |
| **Deployment (Frontend)** | Netlify                                  |
| **Deployment (Backend)**  | Uvicorn, ngrok (for submission)          |

---

## Local Setup & Installation

### Prerequisites
-   Node.js and npm
-   Python 3.9+
-   PostgreSQL Server
-   Poppler (for PDF processing)
-   Tesseract-OCR (optional, for the RAG-based build)

### 1. Frontend Setup

Navigate to the project root directory (`/`):

```bash
# Install dependencies
npm install

# Run the development server
npm run dev