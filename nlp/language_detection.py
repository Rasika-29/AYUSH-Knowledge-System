from langdetect import detect
import nltk
nltk.download('punkt')

def detect_language(sentence):
    try:
        return detect(sentence)
    except:
        return "unknown"
def detect_script(text):
    for ch in text:
        if '\u0B80' <= ch <= '\u0BFF':
            return "tamil"
        elif '\u0600' <= ch <= '\u06FF':
            return "urdu"
        elif '\u0900' <= ch <= '\u097F':
            return "devanagari"
    return "unknown"
DEVANAGARI_DISEASE_CONTEXT = ["रोग", "ज्वर", "कास", "शोथ", "में"]
def extract_devanagari_entities(sentence):
    words = sentence.split()
    herbs, diseases = [], []

    for i, w in enumerate(words):
        if i+1 < len(words) and words[i+1] in DEVANAGARI_DISEASE_CONTEXT:
            diseases.append(w)
        if i+1 < len(words) and words[i+1] in ["चूर्ण", "क्वाथ", "रस"]:
            herbs.append(w)

    return herbs, diseases
def extract_tamil_entities(sentence):
    herbs, diseases = [], []
    words = sentence.split()

    for w in words:
        if w.endswith("நோய்"):
            diseases.append(w.replace("நோய்", ""))
        if w.endswith("மூலிகை") or w.endswith("சூரணம்"):
            herbs.append(w.replace("மூலிகை", ""))

    return herbs, diseases
def extract_urdu_entities(sentence):
    herbs, diseases = [], []

    if "مرض" in sentence:
        diseases.append(sentence.split("مرض")[0].strip())
    if "جڑی بوٹی" in sentence:
        herbs.append(sentence.split("جڑی بوٹی")[0].strip())

    return herbs, diseases
