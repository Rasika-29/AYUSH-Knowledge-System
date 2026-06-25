"""

import pdfplumber
import pytesseract
import os
import cv2
import numpy as np
from langdetect import detect

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

INPUT_DIR = "../data/raw_pdfs"
OUTPUT_DIR = "../data/ocr_text"
os.makedirs(OUTPUT_DIR, exist_ok=True)

def preprocess_image(pil_image):
    img = np.array(pil_image)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    thresh = cv2.adaptiveThreshold(
        gray, 255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY,
        31, 2
    )
    return thresh

def ocr_page(image):
    best_text = ""
    max_len = 0

    for lang in ["san", "hin", "urd", "tam"]:
        text = pytesseract.image_to_string(
            image,
            lang=lang,
            config="--oem 1 --psm 6"
        )

        # Heuristic: choose richest output
        if len(text) > max_len:
            max_len = len(text)
            best_text = text

    return best_text

def ocr_pdf(pdf_path):
    print(f"➡ Processing PDF: {pdf_path}")
    text = ""

    with pdfplumber.open(pdf_path) as pdf:
        print(f"   Total pages: {len(pdf.pages)}")

        for i, page in enumerate(pdf.pages):
            print(f"   ⏳ OCR page {i+1}...")

            image = page.to_image(resolution=300).original
            processed = preprocess_image(image)
            page_text = ocr_page(processed)

            text += page_text + "\n"

    return text

for pdf_file in os.listdir(INPUT_DIR):
    if pdf_file.lower().endswith(".pdf"):
        pdf_path = os.path.join(INPUT_DIR, pdf_file)
        extracted_text = ocr_pdf(pdf_path)

        out_file = pdf_file.replace(".pdf", ".txt")
        with open(os.path.join(OUTPUT_DIR, out_file), "w", encoding="utf-8") as f:
            f.write(extracted_text)

        print(f"✅ Saved: {out_file}")

print("🎉 OCR completed successfully")
"""
"""WORKING CODE"""
"""
import pdfplumber
import pytesseract
import os
import cv2
import numpy as np

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

def preprocess_image(pil_image):
    img = np.array(pil_image)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    thresh = cv2.adaptiveThreshold(
        gray, 255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY,
        31, 2
    )
    return thresh

def ocr_page(image):
    best_text = ""
    max_len = 0
    for lang in ["san", "hin", "urd", "tam"]:
        text = pytesseract.image_to_string(
            image,
            lang=lang,
            config="--oem 1 --psm 6"
        )
        if len(text) > max_len:
            max_len = len(text)
            best_text = text
    return best_text

def ocr_pdf(pdf_path):
    print(f"➡ Processing PDF: {pdf_path}")
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        print(f"   Total pages: {len(pdf.pages)}")
        for i, page in enumerate(pdf.pages):
            if i % 5 == 0:
                print(f"   ⏳ Processed {i+1} pages...")
            image = page.to_image(resolution=300).original
            processed = preprocess_image(image)
            page_text = ocr_page(processed)
            text += page_text + "\n"
    return text

# Only runs if this file is executed directly
if __name__ == "__main__":
    INPUT_DIR = "../data/raw_pdfs"
    OUTPUT_DIR = "../data/ocr_text"
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    for pdf_file in os.listdir(INPUT_DIR):
        if pdf_file.lower().endswith(".pdf"):
            pdf_path = os.path.join(INPUT_DIR, pdf_file)
            extracted_text = ocr_pdf(pdf_path)
            out_file = pdf_file.replace(".pdf", ".txt")
            with open(os.path.join(OUTPUT_DIR, out_file), "w", encoding="utf-8") as f:
                f.write(extracted_text)
            print(f"✅ Saved: {out_file}")
    print("🎉 OCR completed successfully")
"""

import pdfplumber
import pytesseract
import os
import cv2
import numpy as np

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

def preprocess_image(pil_image):
    img = np.array(pil_image)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    thresh = cv2.adaptiveThreshold(
        gray, 255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY,
        31, 2
    )
    return thresh

def ocr_page(image):
    best_text = ""
    max_len = 0
    for lang in ["san", "hin", "urd", "tam"]:
        text = pytesseract.image_to_string(
            image,
            lang=lang,
            config="--oem 1 --psm 6"
        )
        if len(text) > max_len:
            max_len = len(text)
            best_text = text
    return best_text

def ocr_pdf(pdf_path):
    print(f"➡ Processing PDF: {pdf_path}")
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        print(f"   Total pages: {len(pdf.pages)}")
        for i, page in enumerate(pdf.pages):
            print(f"   ⏳ OCR page {i+1}...")
            image = page.to_image(resolution=300).original
            processed = preprocess_image(image)
            page_text = ocr_page(processed)
            text += page_text + "\n"
    return text

# Only runs if this file is executed directly
if __name__ == "__main__":
    INPUT_DIR = "../data/raw_pdfs"
    OUTPUT_DIR = "../data/ocr_text"
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    for pdf_file in os.listdir(INPUT_DIR):
        if pdf_file.lower().endswith(".pdf"):
            pdf_path = os.path.join(INPUT_DIR, pdf_file)
            extracted_text = ocr_pdf(pdf_path)
            out_file = pdf_file.replace(".pdf", ".txt")
            with open(os.path.join(OUTPUT_DIR, out_file), "w", encoding="utf-8") as f:
                f.write(extracted_text)
            print(f"✅ Saved: {out_file}")
    print("🎉 OCR completed successfully")