import spacy
import json
from spacy.training.example import Example
from pathlib import Path

nlp = spacy.blank("xx")  # multilingual

ner = nlp.add_pipe("ner")

DATA = json.loads(Path("../data/train_data.json").read_text(encoding="utf-8"))

for _, ann in DATA:
    for ent in ann["entities"]:
        ner.add_label(ent[2])

optimizer = nlp.initialize()

for epoch in range(20):
    losses = {}
    for text, ann in DATA:
        doc = nlp.make_doc(text)
        example = Example.from_dict(doc, ann)
        nlp.update([example], drop=0.3, losses=losses)
    print(f"Epoch {epoch+1} Loss:", losses)

nlp.to_disk("../models/ayush_ner")
print("✅ Model trained & saved")
