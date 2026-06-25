# nlp1/entity_normalization.py

HERB_NORMALIZATION = {
    # Sanskrit / Devanagari
    "हरिद्रा": "Turmeric",
    "आमलकी": "Amla",
    "गुडूची": "Guduchi",
    "यष्टिमधु": "Licorice",
    "पिप्पली": "Pippali",
    "नीम": "Neem",
    "शुण्ठी": "Dry Ginger",
    "अश्वगंधा": "Ashwagandha",
    "ब्राह्मी": "Brahmi",
    "शतावरी": "Shatavari",
    "त्रिफला": "Triphala",

    # Tamil
    "மஞ்சள்": "Turmeric",
    "நெல்லிக்காய்": "Amla",
    "சீந்தில்": "Guduchi",
    "அதிமதுரம்": "Licorice",
    "திப்பிலி": "Pippali",
    "வேப்பம்": "Neem",
    "சுக்கு": "Dry Ginger",
    "அஸ்வகந்தா": "Ashwagandha",
    "பிராமி": "Brahmi",
    "சதாவரி": "Shatavari",
    "திரிபலா": "Triphala",

    # Urdu
    "ہلدی": "Turmeric",
    "آملہ": "Amla",
    "گلوئے": "Guduchi",
    "ملیٹھی": "Licorice",
    "پپلی": "Pippali",
    "نیم": "Neem",
    "سونٹھ": "Dry Ginger",
    "اشوگندھا": "Ashwagandha",
    "برہمی": "Brahmi",
    "ستواری": "Shatavari",
}

DISEASE_NORMALIZATION = {
    # Sanskrit
    "ज्वर": "Fever",
    "कास": "Cough",
    "श्वास": "Asthma",
    "अतिसार": "Diarrhea",
    "प्रमेह": "Diabetes",
    "कुष्ठ": "Skin Disease",

    # Tamil
    "காய்ச்சல்": "Fever",
    "இருமல்": "Cough",
    "மூச்சுத்திணறல்": "Asthma",
    "வயிற்றுப்போக்கு": "Diarrhea",
    "நீரிழிவு": "Diabetes",
    "தோல் நோய்": "Skin Disease",

    # Urdu
    "بخار": "Fever",
    "کھانسی": "Cough",
    "دمہ": "Asthma",
    "اسہال": "Diarrhea",
    "ذیابیطس": "Diabetes",
    "جلدی بیماری": "Skin Disease",
    "سانس کی بیماری": "Respiratory Disorder"
}
def normalize_entity(text, label):
    if label == "HERB":
        return HERB_NORMALIZATION.get(text, text)
    elif label == "DISEASE":
        return DISEASE_NORMALIZATION.get(text, text)
    return text
