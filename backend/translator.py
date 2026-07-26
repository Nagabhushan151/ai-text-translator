# translator.py
# This file loads the AI translation model and handles the actual translation logic.
# Model used: facebook/m2m100_418M (a free, open-source, multilingual translation model
# that supports 100 languages and can translate directly between any pair of them).

import os
from dotenv import load_dotenv
from langdetect import detect
from transformers import M2M100ForConditionalGeneration, M2M100Tokenizer

# Load environment variables from the .env file
load_dotenv()
MODEL_NAME = os.getenv("MODEL_NAME", "facebook/m2m100_418M")

# Load the model and tokenizer once when the server starts.
# This is done at the top level (not inside a function) so it only happens ONE time,
# instead of reloading the model on every translation request (which would be very slow).
print(f"Loading translation model: {MODEL_NAME} ... (this may take a moment on first run)")
tokenizer = M2M100Tokenizer.from_pretrained(MODEL_NAME)
model = M2M100ForConditionalGeneration.from_pretrained(MODEL_NAME)
print("Model loaded successfully.")


def detect_language(text: str) -> str:
    """
    Detects the source language of the given text automatically.
    Uses the 'langdetect' library, which returns a language code like 'en', 'fr', 'hi', etc.
    """
    try:
        detected_code = detect(text)
        return detected_code
    except Exception:
        # If detection fails for any reason, default to English as a safe fallback
        return "en"


def translate_text(text: str, target_lang: str) -> dict:
    """
    Translates the given text into the target language.
    Steps:
    1. Automatically detect the source language of the input text.
    2. Tell the tokenizer what the source language is.
    3. Generate the translation, forcing the output to be in the target language.
    """
    # Step 1: Detect the source language automatically
    source_lang = detect_language(text)

    # Step 2: Set the source language on the tokenizer
    tokenizer.src_lang = source_lang

    # Encode the input text into tokens the model understands
    encoded_text = tokenizer(text, return_tensors="pt")

    # Step 3: Generate the translation.
    # "forced_bos_token_id" tells the model which language to translate INTO.
    generated_tokens = model.generate(
        **encoded_text,
        forced_bos_token_id=tokenizer.get_lang_id(target_lang),
    )

    # Decode the generated tokens back into readable text
    translated_text = tokenizer.batch_decode(
        generated_tokens, skip_special_tokens=True
    )[0]

    return {
        "translated_text": translated_text,
        "detected_language": source_lang,
    }