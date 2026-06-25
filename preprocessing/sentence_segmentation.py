import os
import re

INPUT_DIR = "../data/cleaned_text"
OUTPUT_DIR = "../data/sentences"

os.makedirs(OUTPUT_DIR, exist_ok=True)

def segment_text(text):
    # Split using common punctuation seen in OCR
    sentences = re.split(r"[\.।!?…]", text)

    # Clean short/noisy fragments
    sentences = [
        s.strip() for s in sentences
        if len(s.strip()) > 20
    ]

    return sentences

for file in os.listdir(INPUT_DIR):
    if not file.endswith(".txt"):
        continue

    with open(os.path.join(INPUT_DIR, file), encoding="utf-8") as f:
        text = f.read()

    segments = segment_text(text)

    out_path = os.path.join(OUTPUT_DIR, file)
    with open(out_path, "w", encoding="utf-8") as f:
        for s in segments:
            f.write(s + "\n")

print("✅ Sentence segmentation done")
