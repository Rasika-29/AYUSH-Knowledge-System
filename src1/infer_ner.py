import spacy

nlp = spacy.load("../models/ayush_ner")

text = """हरिद्रा ज्वरनाशक है।
آملہ بخار کے لئے مفید ہے۔
மஞ்சள் காய்ச்சலுக்கு பயன்படும்"""

doc = nlp(text)

for ent in doc.ents:
    print(ent.text, "—", ent.label_)

