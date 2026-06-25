"""
import os
import re
import unicodedata

INPUT_DIR = "../data/ocr_text"
OUTPUT_DIR = "../data/cleaned_text"

os.makedirs(OUTPUT_DIR, exist_ok=True)

def clean_text(text):
    # Normalize unicode
    text = unicodedata.normalize("NFKC", text)

    # Remove excessive spaces
    text = re.sub(r"\s+", " ", text)

    # Remove very long number sequences (OCR noise)
    text = re.sub(r"\d{4,}", " ", text)

    return text.strip()

for file in os.listdir(INPUT_DIR):
    if not file.endswith(".txt"):
        continue

    with open(os.path.join(INPUT_DIR, file), encoding="utf-8", errors="ignore") as f:
        text = f.read()

    cleaned = clean_text(text)

    with open(os.path.join(OUTPUT_DIR, file), "w", encoding="utf-8") as f:
        f.write(cleaned)

print("✅ Basic cleaning done")
"""

import os
import re
import unicodedata

def clean_text(text):
    """
    Clean the OCR text:
    - Normalize Unicode
    - Remove excessive spaces
    - Remove long number sequences (OCR noise)
    """
    # Normalize unicode
    text = unicodedata.normalize("NFKC", text)

    # Remove excessive spaces
    text = re.sub(r"\s+", " ", text)

    # Remove very long number sequences (OCR noise)
    text = re.sub(r"\d{4,}", " ", text)

    return text.strip()


# Only runs if this file is executed directly
if __name__ == "__main__":
    INPUT_DIR = "../data/ocr_text"
    OUTPUT_DIR = "../data/cleaned_text"
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    for file in os.listdir(INPUT_DIR):
        if not file.endswith(".txt"):
            continue

        with open(os.path.join(INPUT_DIR, file), encoding="utf-8", errors="ignore") as f:
            text = f.read()

        cleaned = clean_text(text)

        with open(os.path.join(OUTPUT_DIR, file), "w", encoding="utf-8") as f:
            f.write(cleaned)

    print("✅ Basic cleaning done")
