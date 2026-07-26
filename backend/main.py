# main.py
# This is the entry point of our FastAPI backend.
# It exposes a single API endpoint: POST /translate
# which the React frontend calls to get AI-translated text.

import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from translator import translate_text

# Load environment variables from the .env file
load_dotenv()
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

# Create the FastAPI application instance
app = FastAPI(title="AI Text Translator API")

# Enable CORS so our React frontend (running on a different port) is allowed
# to send requests to this backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Defines the shape of the JSON body the frontend must send to /translate
class TranslationRequest(BaseModel):
    text: str
    target_lang: str


# Defines the shape of the JSON response we send back to the frontend
class TranslationResponse(BaseModel):
    translated_text: str
    detected_language: str


@app.post("/translate", response_model=TranslationResponse)
def translate(request: TranslationRequest):
    """
    Receives text and a target language from the frontend,
    runs it through the AI model, and returns the translated text.
    """
    # Basic validation: make sure the text isn't empty
    if not request.text.strip():
        raise HTTPException(status_code=400, detail="Text field cannot be empty.")

    # Run the translation using our translator module
    result = translate_text(request.text, request.target_lang)

    return TranslationResponse(
        translated_text=result["translated_text"],
        detected_language=result["detected_language"],
    )


@app.get("/")
def root():
    """Simple health check endpoint to confirm the API is running."""
    return {"message": "AI Text Translator API is running."}