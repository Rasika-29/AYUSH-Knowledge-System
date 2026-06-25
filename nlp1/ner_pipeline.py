"""import spacy

# Load the base SpaCy English model (or multilingual if needed)
nlp = spacy.load("en_core_web_sm")

# For AYUSH domain, we can define a simple dictionary-based NER for now
HERBS = ["Tulsi", "Adrak", "Ashwagandha", "Aloe Vera"]
DISEASES = ["Jwar", "Khansi", "Bukhar"]
TREATMENTS = ["Churna", "Kwath", "Oil Massage"]

def analyze_text(text):
    doc = nlp(text)
    entities = []

    for token in doc:
        if token.text in HERBS:
            entities.append({"text": token.text, "label": "HERB"})
        elif token.text in DISEASES:
            entities.append({"text": token.text, "label": "DISEASE"})
        elif token.text in TREATMENTS:
            entities.append({"text": token.text, "label": "TREATMENT"})
        # fallback: include SpaCy detected entities
    for ent in doc.ents:
        entities.append({"text": ent.text, "label": ent.label_})

    return entities
"""
"""
import spacy

# Load SpaCy English model
nlp = spacy.load("en_core_web_sm")  # later replace with custom model for AYUSH

def analyze_text(text):
    
    doc = nlp(text)

    # POS tagging and lemmatization
    tokens_info = [
        {"text": token.text, "lemma": token.lemma_, "pos": token.pos_}
        for token in doc
    ]

    # Named Entities (dynamic, from text itself)
    entities = [
        {"text": ent.text, "label": ent.label_}
        for ent in doc.ents
    ]

    return {
        "tokens": tokens_info,
        "entities": entities
    }
"""

"""
# ner_pipeline.py
import re
# herb_dict.py

# =========================
# HERB DICTIONARY (50-100 entries)
# =========================
HERBS = [
    # Hindi/Sanskrit
    "अश्वगंधा", "त्रिफला", "ब्राह्मी", "नीम", "अर्जुन", "गोखरू",
    "कसौला", "शंखपुष्पी", "पिप्पली", "भृंगराज", "हल्दी", "अमलकी",
    "सौंठ", "तुलसी", "अजवाइन", "हींग", "मुलहठी", "जटामांसी", "सफेद मूसली",
    "गिलोय", "अक्योट", "कुमारी", "च्यवनप्राश", "सिंहपर्णी", "कचनार",
    
    # Urdu
    "ادرک", "سونٹھ", "ہلدی", "آلوے", "پیپرمنٹ", "گلاؤس", "کھجور",
    
    # Tamil
    "மஞ்சள்", "கடுகு", "வெந்தயம்", "சிலிம்", "சித்தம்", "ஆம்லா",
    
    # English
    "Ashwagandha", "Triphala", "Neem", "Turmeric", "Tulsi", "Aloe Vera",
    "Brahmi", "Ginger", "Peppermint", "Gotu Kola", "Holy Basil", "Shankhpushpi"
]

# =========================
# DISEASE DICTIONARY (50-100 entries)
# =========================
DISEASES = [
    # Hindi/Sanskrit
    "दर्द", "सर्दी", "जुकाम", "खांसी", "ज्वर", "वात रोग", "कफ रोग", "पित्त रोग",
    "अस्थमा", "दमा", "ब्लड शुगर", "शरीर दर्द", "मधुमेह", "पेट दर्द",
    
    # Urdu
    "سر درد", "پیٹ درد", "نزلہ", "زکام", "خارش", "جلد کی بیماری", "بخار",
    
    # Tamil
    "மூட்டு வலி", "நோய்", "புற்றுநோய்", "மருத்துவ நோய்", "உடல் வலி",
    
    # English
    "Fever", "Cold", "Cough", "Asthma", "Diabetes", "Back Pain", "Headache",
    "Joint Pain", "Stomach Pain", "Skin Disease", "Influenza", "Hypertension"
]


# Regex to detect dosages in multiple languages
DOSAGE_REGEX = r"\d+\s*(mg|g|ml|मि|مل|ग्राम|ग्रॅम|mg\.|ML|ML|mg)"

def analyze_text(text):
    entities = []

    # 1️⃣ Clean text: normalize spaces and newlines
    text = re.sub(r'\s+', ' ', text).strip()

    # 2️⃣ Tokenize roughly by space/punctuation
    tokens = re.split(r'[ ,;\n]', text)

    for token in tokens:
        token_clean = token.strip()
        if not token_clean:
            continue

        # 3️⃣ Match Herbs
        if token_clean in HERBS:
            entities.append({"text": token_clean, "label": "HERB"})

        # 4️⃣ Match Diseases
        elif token_clean in DISEASES:
            entities.append({"text": token_clean, "label": "DISEASE"})

        # 5️⃣ Match Dosages
        elif re.match(DOSAGE_REGEX, token_clean):
            entities.append({"text": token_clean, "label": "DOSAGE"})

    return entities

# =========================
# Example usage
# =========================
"""


""" WORKING CODE

# backend/nlp/ner_pipeline.py

import re
import unicodedata

# ------------------------------
# Sample dictionaries for AYUSH
# Add 50–100 entries each for robust detection
# ------------------------------

HERBS = [
    "Tulsi", "Ashwagandha", "Amla", "Ginger", "Adrak", "Mint", "Neem",
    "Hibiscus", "Saffron", "Giloy", "Licorice", "Clove", "Cinnamon",
    "Cardamom", "Fennel", "Turmeric", "Peppermint", "Brahmi", "Gotu Kola",
    "Tulsi", "Thyme", "Rosemary", "Kalonji", "Haridra", "Ashoka",
    "अदरक", "तुलसी", "अश्वगंधा", "पिप्पली", "गिलोय", "नीम", "हल्दी", "अमला",
    "ادرک", "تولسی", "آشواگانڈھا", "گیلوے", "نیلم", "ہلدی", "آملہ",
    "இஞ்சி", "துளசி", "அஸ்வகந்தா", "நீம்", "மஞ்சள்", "ஆம்லா"
]

DISEASES = [
    "Fever", "Jwar", "Cold", "Cough", "Headache", "Migraine", "Diabetes",
    "Hypertension", "Arthritis", "Asthma", "Dyspepsia", "Back pain",
    "दमा", "ज्वर", "सर्दी", "खाँसी", "माइग्रेन", "मधुमेह", "रक्तचाप",
    "پٹھوں کا درد", "تپ دق", "سردی", "کھانسی", "سر درد", "شوگر", "بلڈ پریشر",
    "காய்ச்சல்", "மூச்சுக்காற்று", "சளி", "தலைவலி", "மிக்ரேன்", "சர்க்கரை நோய்"
]

# Simple DOSAGE regex (can be improved)
DOSAGE_REGEX = r'(\d+\s*(mg|ml|g|चम्मच|قرص)?)'

# ------------------------------
# Utility functions
# ------------------------------

def clean_token(token):
    
    token = ''.join(c for c in token if unicodedata.category(c)[0] != 'C')
    token = token.strip('.,;:!?()[]{}"\'')
    return token

# ------------------------------
# Main NER function
# ------------------------------

def analyze_text(text):
    
    entities = []

    if not text:
        return {"entities": entities}

    # Normalize spaces
    text = re.sub(r'\s+', ' ', text).strip()

    # Split on non-word characters (handles Unicode)
    tokens = re.split(r'\W+', text)

    for token in tokens:
        token_clean = clean_token(token)
        if not token_clean:
            continue

        # Check herbs
        if token_clean in HERBS or token_clean.lower() in [h.lower() for h in HERBS]:
            entities.append({"text": token_clean, "label": "HERB"})

        # Check diseases
        elif token_clean in DISEASES or token_clean.lower() in [d.lower() for d in DISEASES]:
            entities.append({"text": token_clean, "label": "DISEASE"})

        # Check dosages
        elif re.match(DOSAGE_REGEX, token_clean):
            entities.append({"text": token_clean, "label": "DOSAGE"})

    return {"entities": entities}
"""

""" WORKING CODE
import re

# ---------------------------
# BASIC SENTENCE SPLITTER
# ---------------------------
def split_sentences(text):
    # Works reasonably for Sanskrit, Tamil, Urdu OCR
    return re.split(r"[।.!?\n]+", text)

# ---------------------------
# DICTIONARIES (SAMPLES – you can expand)
# ---------------------------

HERBS = {
    # Sanskrit / Hindi
    "अदरक", "सौंठ", "हरिद्रा", "तुलसी", "आंवला",
    # Tamil
    "இஞ்சி", "மஞ்சள்", "துளசி",
    # Urdu
    "ادرک", "ہلدی", "تلسی",
    # English
    "ginger", "turmeric", "tulsi"
}

DISEASES = {
    # Sanskrit / Hindi
    "ज्वर", "दर्द", "कास", "श्वास",
    # Tamil
    "காய்ச்சல்", "வலி",
    # Urdu
    "بخار", "درد",
    # English
    "fever", "pain", "cough"
}

TREATMENTS = {
    # Sanskrit / Hindi
    "काढ़ा", "चूर्ण", "लेप",
    # Tamil
    "கஷாயம்", "பொடி",
    # Urdu
    "جوشاندہ", "سفوف",
    # English
    "decoction", "powder"
}

# ---------------------------
# CONTEXT WORDS (VERY IMPORTANT)
# ---------------------------
TREATMENT_CONTEXT = {
    "उपयोगी", "लाभकारी", "निवारक", "उपचार",
    "effective", "treats", "beneficial",
    "மருத்துவ", "பயனுள்ளது",
    "علاج", "مفید"
}

DOSAGE_CONTEXT = {
    "ग्राम", "मि", "ml", "mg",
    "மில்லி", "கிராம்",
    "گرام", "مل"
}

# ---------------------------
# CORE NLP FUNCTION
# ---------------------------
def analyze_text(text):
    sentences = split_sentences(text)

    entities = []
    relations = []

    for sent in sentences:
        sent = sent.strip()
        if not sent:
            continue

        found_herbs = [h for h in HERBS if h in sent]
        found_diseases = [d for d in DISEASES if d in sent]
        found_treatments = [t for t in TREATMENTS if t in sent]
        found_context = [c for c in TREATMENT_CONTEXT if c in sent]

        # Add entities
        for h in found_herbs:
            entities.append({"text": h, "label": "HERB"})
        for d in found_diseases:
            entities.append({"text": d, "label": "DISEASE"})
        for t in found_treatments:
            entities.append({"text": t, "label": "TREATMENT"})

        # Build relations (UNDERSTANDING)
        if found_herbs and found_diseases and found_context:
            for h in found_herbs:
                for d in found_diseases:
                    relations.append({
                        "herb": h,
                        "disease": d,
                        "treatment": found_treatments[0] if found_treatments else None,
                        "context": found_context[0],
                        "sentence": sent,
                        "confidence": 0.8
                    })

    # Remove duplicates
    entities = [dict(t) for t in {tuple(e.items()) for e in entities}]

    return {
        "entities": entities,
        "relations": relations
    }
"""
"""   WORKING CODE """
"""
import os
import re
from nlp1.entity_normalization import normalize_entity


# ---------------------------
# HELPER FUNCTIONS
# ---------------------------

def load_terms(filename):
    
    BASE_DIR = os.path.dirname(__file__)  # folder where ner_pipeline.py is
    path = os.path.join(BASE_DIR, filename)
    with open(path, "r", encoding="utf-8") as f:
        return set(line.strip() for line in f if line.strip())

def split_sentences(text):
    
    return re.split(r"[।.!?\n]+", text)

# ---------------------------
# LOAD DICTIONARIES
# ---------------------------
HERBS = load_terms("herbs.txt")
DISEASES = load_terms("diseases.txt")

# Optional Treatments (hardcoded for now, can also be loaded from a file)
TREATMENTS = {
    "काढ़ा", "चूर्ण", "लेप",       # Sanskrit / Hindi
    "கஷாயம்", "பொடி",            # Tamil
    "جوشاندہ", "سفوف",             # Urdu
    "decoction", "powder"          # English
}

# ---------------------------
# CONTEXT WORDS
# ---------------------------
TREATMENT_CONTEXT = {
    "उपयोगी", "लाभकारी", "निवारक", "उपचार",
    "effective", "treats", "beneficial",
    "மருத்துவ", "பயனுள்ளது",
    "علاج", "مفید"
}

DOSAGE_CONTEXT = {
    "ग्राम", "मि", "ml", "mg",
    "மில்லி", "கிராம்",
    "گرام", "مل"
}

# ---------------------------
# CORE NER + RELATION FUNCTION
# ---------------------------
def analyze_text(text):
   
    sentences = split_sentences(text)

    entities = []
    relations = []

    for sent in sentences:
        sent = sent.strip()
        if not sent:
            continue

        # Find matches
        found_herbs = [h for h in HERBS if h in sent]
        found_diseases = [d for d in DISEASES if d in sent]
        found_treatments = [t for t in TREATMENTS if t in sent]
        found_context = [c for c in TREATMENT_CONTEXT if c in sent]

        # Add entities

        for h in found_herbs:
            entities.append({"text": h, "label": "HERB"})
        for d in found_diseases:
            entities.append({"text": d, "label": "DISEASE"})
        for t in found_treatments:
            entities.append({"text": t, "label": "TREATMENT"})
        

       


        # Build herb-disease-treatment relations
        if found_herbs and found_diseases:
            for h in found_herbs:
                for d in found_diseases:

                    relations.append({
                        "herb": h,
                        "disease": d,
                        "treatment": found_treatments[0] if found_treatments else None,
                        "context": found_context[0] if found_context else None,
                        "sentence": sent,
                        "confidence": 0.8
                    })
                    



    # Remove duplicate entities

    entities = [dict(t) for t in {tuple(e.items()) for e in entities}]
    

    return {
        "entities": entities,
        "relations": relations
    }

"""

""" WORKING CODE"""
import os
import re
#from nlp1.entity_normalization import normalize_entity


# ---------------------------
# HELPER FUNCTIONS
# ---------------------------

def load_terms(filename):
    BASE_DIR = os.path.dirname(__file__)  # folder where ner_pipeline.py is
    path = os.path.join(BASE_DIR, filename)
    with open(path, "r", encoding="utf-8") as f:
        return set(line.strip() for line in f if line.strip())

def split_sentences(text):
    return re.split(r"[।.!?\n]+", text)

# ---------------------------
# LOAD DICTIONARIES
# ---------------------------
HERBS = load_terms("herbs.txt")
DISEASES = load_terms("diseases.txt")

# Optional Treatments (hardcoded for now, can also be loaded from a file)
TREATMENTS = {
    "काढ़ा", "चूर्ण", "लेप",       # Sanskrit / Hindi
    "கஷாயம்", "பொடி",            # Tamil
    "جوشاندہ", "سفوف",             # Urdu
    "decoction", "powder"          # English
}

# ---------------------------
# CONTEXT WORDS
# ---------------------------
TREATMENT_CONTEXT = {
    "उपयोगी", "लाभकारी", "निवारक", "उपचार",
    "effective", "treats", "beneficial",
    "மருத்துவ", "பயனுள்ளது",
    "علاج", "مفید"
}

DOSAGE_CONTEXT = {
    "ग्राम", "मि", "ml", "mg",
    "மில்லி", "கிராம்",
    "گرام", "مل"
}

# ---------------------------
# CORE NER + RELATION FUNCTION
# ---------------------------
"""
def analyze_text(text):
    
    sentences = split_sentences(text)

    entities = []
    relations = []

    for sent in sentences:
        sent = sent.strip()
        if not sent:
            continue

        # Find matches
        found_herbs = [h for h in HERBS if h in sent]
        found_diseases = [d for d in DISEASES if d in sent]
        found_treatments = [t for t in TREATMENTS if t in sent]
        found_context = [c for c in TREATMENT_CONTEXT if c in sent]

        # Add entities
        for h in found_herbs:
            entities.append({"text": h, "label": "HERB"})
        for d in found_diseases:
            entities.append({"text": d, "label": "DISEASE"})
        for t in found_treatments:
            entities.append({"text": t, "label": "TREATMENT"})

        # Build herb-disease-treatment relations
        if found_herbs and found_diseases:
            for h in found_herbs:
                for d in found_diseases:
                    relations.append({
                        "herb": h,
                        "disease": d,
                        "treatment": found_treatments[0] if found_treatments else None,
                        "context": found_context[0] if found_context else None,
                        "sentence": sent,
                        "confidence": 0.8
                    })

    # Remove duplicate entities
    entities = [dict(t) for t in {tuple(e.items()) for e in entities}]

    return {
        "entities": entities,
        "relations": relations
    }
"""
""" WORKING
def analyze_text(text):

    sentences = split_sentences(text)

    entities = []
    relations = []

    all_herbs = set()
    all_diseases = set()
    all_treatments = set()

    # -------- First Pass: Collect Entities --------
    for sent in sentences:
        sent = sent.strip()
        if not sent:
            continue

        sent_lower = sent.lower()

        for h in HERBS:
            if h.lower() in sent_lower:
                all_herbs.add(h)

        for d in DISEASES:
            if d.lower() in sent_lower:
                all_diseases.add(d)

        for t in TREATMENTS:
            if t.lower() in sent_lower:
                all_treatments.add(t)

    # -------- Add Entities --------
    for h in all_herbs:
        entities.append({"text": h, "label": "HERB"})

    for d in all_diseases:
        entities.append({"text": d, "label": "DISEASE"})

    for t in all_treatments:
        entities.append({"text": t, "label": "TREATMENT"})

    # -------- Force Relations (Global Pairing) --------
    if all_herbs and all_diseases:
        for h in all_herbs:
            for d in all_diseases:
                relations.append({
                    "herb": h,
                    "disease": d,
                    "treatment": list(all_treatments)[0] if all_treatments else None,
                    "context": "document_level",
                    "sentence": "Derived from document",
                    "confidence": 0.7
                })

    print("HERBS:", all_herbs)
    print("DISEASES:", all_diseases)
    print("RELATIONS:", relations)

    return {
        "entities": entities,
        "relations": relations
    }
"""

"""
def analyze_text(text):

    sentences = split_sentences(text)

    entities = []
    relations = []

    current_disease = None
    disease_index = -1

    for i, sent in enumerate(sentences):
        sent = sent.strip()
        if not sent:
            continue

        # -------- Detect Disease Heading --------
        for d in DISEASES:
            if d in sent:
                current_disease = d
                disease_index = i

        # -------- If We Are Inside Disease Section --------
        if current_disease:
            for h in HERBS:
                if h in sent:

                    # Distance-based confidence
                    distance = i - disease_index
                    confidence = max(0.5, 1 - (distance * 0.1))

                    relations.append({
                        "herb": h,
                        "disease": current_disease,
                        "confidence": round(confidence, 2),
                        "sentence": sent
                    })

    # -------- Create Unique Entity List --------
    unique_herbs = set(r["herb"] for r in relations)
    unique_diseases = set(r["disease"] for r in relations)

    for h in unique_herbs:
        entities.append({"text": h, "label": "HERB"})

    for d in unique_diseases:
        entities.append({"text": d, "label": "DISEASE"})

    return {
        "entities": entities,
        "relations": relations
    }

"""
"""WORKING CODE"""

def analyze_text(text):
    sentences = split_sentences(text)

    entities = []
    relations = []

    current_disease = None
    disease_index = -1
    diseases_in_text = set()  # Track all diseases found
    herbs_in_text = set()     # Track all herbs found

    # -------- Process Sentences --------
    for i, sent in enumerate(sentences):
        sent = sent.strip()
        if not sent:
            continue

        # -------- Detect Diseases in Sentence --------
        for d in DISEASES:
            if d in sent:
                current_disease = d
                disease_index = i
                diseases_in_text.add(d)  # Track disease
                # Do NOT break; allow multiple diseases in same sentence

        # -------- Detect Herbs in Sentence --------
        for h in HERBS:
            if h in sent:
                herbs_in_text.add(h)
                if current_disease:
                    # Distance-based confidence
                    distance = i - disease_index

# Base score
                    confidence = 1 - (distance * 0.1)

# Boost if in same sentence
                    if distance == 0:
                        confidence += 0.2

# Boost if treatment words present
                    if any(word in sent for word in TREATMENT_CONTEXT):
                        confidence += 0.1

# Boost if dosage info present
                    if any(word in sent for word in DOSAGE_CONTEXT):
                        confidence += 0.05

# Clamp between 0.5 and 0.95
                    confidence = max(0.5, min(0.95, confidence))
                    relations.append({
                        "herb": h,
                        "disease": current_disease,
                        "confidence": round(confidence, 2),
                        "sentence": sent
                    })

    # -------- Create Entities --------
    for h in herbs_in_text:
        entities.append({"text": h, "label": "HERB"})

    for d in diseases_in_text:
        entities.append({"text": d, "label": "DISEASE"})

    return {
        "entities": entities,
        "relations": relations
    }

"""
def analyze_text(text):
    sentences = split_sentences(text)

    entities = []
    relations = []

    diseases_in_text = set()  # Track all diseases found
    herbs_in_text = set()     # Track all herbs found

    # -------- Process Sentences --------
    for i, sent in enumerate(sentences):
        sent = sent.strip()
        if not sent:
            continue

        # -------- Detect All Diseases in Sentence --------
        current_diseases = [d for d in DISEASES if d in sent]
        for d in current_diseases:
            diseases_in_text.add(d)  # Track disease

        # -------- Detect All Herbs in Sentence --------
        current_herbs = [h for h in HERBS if h in sent]
        for h in current_herbs:
            herbs_in_text.add(h)

        # -------- Create Relations for Each Herb-Disease Pair --------
        for d in current_diseases:
            for h in current_herbs:
                # Distance-based confidence (optional, can refine later)
                confidence = 1.0  # since they appear in same sentence
                relations.append({
                    "herb": h,
                    "disease": d,
                    "confidence": round(confidence, 2),
                    "sentence": sent
                })

    # -------- Create Entities --------
    for h in herbs_in_text:
        entities.append({"text": h, "label": "HERB"})

    for d in diseases_in_text:
        entities.append({"text": d, "label": "DISEASE"})

    
    return {
        "entities": entities,
        "relations": relations
    }
"""