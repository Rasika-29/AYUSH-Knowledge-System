import json
from pathlib import Path
import random

HERBS = Path("../data/dictionaries/herbs.txt").read_text(encoding="utf-8").splitlines()
DISEASES = Path("../data/dictionaries/diseases.txt").read_text(encoding="utf-8").splitlines()

HERBS = [h.strip() for h in HERBS if h.strip() and not h.startswith("#")]
DISEASES = [d.strip() for d in DISEASES if d.strip() and not d.startswith("#")]

TRAIN_DATA = []

# Create synthetic sentences
for herb in HERBS:
    sentence = f"{herb} औषधि उपयोगी है"
    start = sentence.find(herb)
    end = start + len(herb)
    TRAIN_DATA.append(
        (sentence, {"entities": [(start, end, "HERB")]})
    )

for disease in DISEASES:
    sentence = f"{disease} रोग की चिकित्सा आवश्यक है"
    start = sentence.find(disease)
    end = start + len(disease)
    TRAIN_DATA.append(
        (sentence, {"entities": [(start, end, "DISEASE")]})
    )

random.shuffle(TRAIN_DATA)

Path("../data/train_data.json").write_text(
    json.dumps(TRAIN_DATA, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

print("✅ Training data prepared with entity spans")
