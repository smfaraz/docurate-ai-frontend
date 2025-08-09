# backend/services/document_processor.py
import requests
from io import BytesIO
from typing import List
from pdf2image import convert_from_bytes
from PIL import Image

# Poppler path is still needed for pdf-to-image conversion
POPPLER_PATH = r"C:\Users\FARAAZ\Downloads\Release-24.08.0-0\poppler-24.08.0\Library\bin"

def download_file(url: str) -> BytesIO:
    try:
        response = requests.get(url)
        response.raise_for_status()
        return BytesIO(response.content)
    except requests.exceptions.RequestException as e:
        print(f"Error downloading file from {url}: {e}")
        raise

def get_document_pages_as_images(doc_url: str) -> List[Image.Image]:
    """
    Downloads a PDF and converts each page into a high-resolution PIL Image object.
    """
    print("   -> Converting PDF pages to images...")
    file_content = download_file(doc_url)
    
    try:
        images = convert_from_bytes(file_content.getvalue(), poppler_path=POPPLER_PATH, dpi=300)
        print(f"      -> Converted {len(images)} pages to images.")
        return images
    except Exception as e:
        print(f"!!! ERROR during PDF to image conversion: {e}")
        raise