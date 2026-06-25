import re
import spacy
from pathlib import Path

nlp = spacy.load("../models/ayush_ner_model")

HERBS = Path("../data/dictionaries/herbs.txt").read_text(encoding="utf-8").splitlines()
DISEASES = Path("../data/dictionaries/diseases.txt").read_text(encoding="utf-8").splitlines()

def hybrid_ner(text):
    results = {}

    doc = nlp(text)
    for ent in doc.ents:
        results[(ent.start_char, ent.end_char)] = ent.label_

    for herb in HERBS:
        for m in re.finditer(herb, text):
            results[(m.start(), m.end())] = "HERB"

    for disease in DISEASES:
        for m in re.finditer(disease, text):
            results[(m.start(), m.end())] = "DISEASE"

    return results


text = "बलिवफलम्‌ ज्वरनाशक औषधि है।"
print(hybrid_ner(text))
