# bert_semantic_demo.py

from sentence_transformers import SentenceTransformer, util
import torch

print("\nLoading Multilingual BERT model...\n")

# Load lightweight multilingual BERT
model = SentenceTransformer('paraphrase-multilingual-MiniLM-L12-v2')

# -------------------------------
# Sample Disease Descriptions
# -------------------------------
diseases = {
    "Asthma": "chronic breathing difficulty and cough",
    "Diabetes": "high blood sugar frequent urination fatigue",
    "Arthritis": "joint pain stiffness swelling",
    "Common Cold": "cough sneezing mild fever"
}

# -------------------------------
# User Input
# -------------------------------
user_input = input("Enter symptoms: ")

# Encode user input
user_embedding = model.encode(user_input, convert_to_tensor=True)

print("\nCalculating semantic similarity...\n")

# Compare with each disease
results = []

for disease, description in diseases.items():
    disease_embedding = model.encode(description, convert_to_tensor=True)
    similarity = util.cos_sim(user_embedding, disease_embedding)
    score = similarity.item()
    results.append((disease, score))

# Sort by similarity score
results = sorted(results, key=lambda x: x[1], reverse=True)

print("Top Matches:\n")

for disease, score in results:
    print(f"{disease} → Similarity Score: {round(score, 3)}")

print("\nMost Relevant Prediction:", results[0][0])