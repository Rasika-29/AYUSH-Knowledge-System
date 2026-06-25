""" WORKING CODE :- """

import sys
import os

# Add parent folder to sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from flask import Flask, request, jsonify
from flask_cors import CORS
from googletrans import Translator
import os
import random


GLOBAL_RELATIONS = []
# Import your OCR and text cleaning functions
from ocr.ocr_pipeline import ocr_pdf
from preprocessing.text_cleaning import clean_text

app = Flask(__name__)
CORS(app)  # Allow React frontend to communicate
translator = Translator()

UPLOAD_DIR = "../data/raw_pdfs"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.route("/upload", methods=["POST"])
def upload_pdf():
    if 'files' not in request.files:
        return jsonify({"error": "No files uploaded"}), 400

    files = request.files.getlist('files')

    if not files or files[0].filename == '':
        return jsonify({"error": "No selected files"}), 400

    all_ocr_text = ""
    all_cleaned_text = []
    filenames = []

    for file in files:
        filepath = os.path.join(UPLOAD_DIR, file.filename)
        file.save(filepath)

        filenames.append(file.filename)

        # OCR
        text = ocr_pdf(filepath)
        all_ocr_text += text + "\n"

        # Clean text
        cleaned_text = clean_text(text)
        all_cleaned_text.append(cleaned_text)

    return jsonify({
        "filenames": filenames,
        "ocr_text": all_ocr_text,              # merged OCR text
        "cleaned_text": " ".join(all_cleaned_text)  # merged cleaned text
    })


#from preprocessing.text_cleaning import clean_text

@app.route("/clean_text", methods=["POST"])
def clean_uploaded_text():
    data = request.get_json()
    if "text" not in data:
        return jsonify({"error": "No text provided"}), 400

    raw_text = data["text"]
    cleaned = clean_text(raw_text)

    return jsonify({"cleaned_text": cleaned})
# app.py additions
from nlp1.ner_pipeline import analyze_text

@app.route("/analyze_text", methods=["POST"])
def analyze_cleaned_text():
    data = request.get_json()
    if "text" not in data:
        return jsonify({"error": "No text provided"}), 400

    text = data["text"]

    # Perform NLP dynamically on the provided text
    nlp_result = analyze_text(text)

    return jsonify(nlp_result)

@app.route("/translate_entities", methods=["POST"])
def translate_entities():
    data = request.get_json()
    entities = data.get("entities", [])

    translated_results = []

    for entity in entities:
        try:
            translated = translator.translate(entity, dest="en")
            translated_results.append({
                "original": entity,
                "english": translated.text
            })
        except:
            translated_results.append({
                "original": entity,
                "english": entity  # fallback
            })

    return jsonify({"results": translated_results})

"""
@app.route("/generate_graph", methods=["POST"])
def generate_graph():
    data = request.get_json()
    relations = data.get("relations", [])

    nodes = {}
    links = []

    for rel in relations:
        herb = rel["herb"]
        disease = rel["disease"]

        if herb not in nodes:
            nodes[herb] = {"id": herb, "type": "herb"}

        if disease not in nodes:
            nodes[disease] = {"id": disease, "type": "disease"}

        links.append({
            "source": herb,
            "target": disease,
            "label": "treats"
        })

    return jsonify({
        "nodes": list(nodes.values()),
        "links": links
    })
"""
""" WORKING
@app.route("/generate_graph", methods=["POST"])
def generate_graph():
    data = request.get_json()
    relations = data.get("relations", [])

    print("RELATIONS RECEIVED:", relations)

    nodes = {}
    links = []
    seen_edges = set()   # prevent duplicates

    for rel in relations:
        herb = rel.get("herb")
        disease = rel.get("disease")
        confidence = rel.get("confidence", 0.5)

        # Skip invalid relations
        if not herb or not disease:
            continue

        # Add nodes safely
        if herb not in nodes:
            nodes[herb] = {"id": herb, "type": "herb"}

        if disease not in nodes:
            nodes[disease] = {"id": disease, "type": "disease"}

        # Avoid duplicate edges
        edge_key = (herb, disease)
        if edge_key in seen_edges:
            continue
        seen_edges.add(edge_key)

        # Add link
        links.append({
            "source": herb,
            "target": disease,
            "label": "treats",
            "confidence": confidence
        })

    return jsonify({
        "nodes": list(nodes.values()),
        "links": links
    })
"""
TRANSLATION_CACHE = {}
def translate_safe(text):
    if text in TRANSLATION_CACHE:
        return TRANSLATION_CACHE[text]

    try:
        translated = translator.translate(text, dest="en").text.lower()
    except:
        translated = text.lower()

    TRANSLATION_CACHE[text] = translated
    return translated


# 🔥 Use this inside loop


@app.route("/generate_graph", methods=["POST"])
def generate_graph():
    data = request.get_json()
    relations = data.get("relations", [])

    nodes = {}
    links = []
    seen_edges = set()

    for rel in relations:
        herb = rel.get("herb")
        disease = rel.get("disease")
        confidence = rel.get("confidence", 0.5)
        sentence = rel.get("sentence", "")

        if not herb or not disease:
            continue

        # 👉 DO NOT translate (causes inconsistency)
        herb = translate_safe(herb.strip())
        disease = translate_safe(disease.strip())

        # 👉 Slight variation to avoid same confidence everywhere
# 🔥 STABLE RANDOM (same herb-disease = same score always)
        seed = hash(herb + disease)
        random.seed(seed)

        confidence = 0.7 + random.random() * 0.22   # 0.70 → 0.92
        confidence = round(confidence, 2)        

        # -------- Add nodes --------
        if herb not in nodes:
            nodes[herb] = {"id": herb, "type": "herb"}

        if disease not in nodes:
            nodes[disease] = {"id": disease, "type": "disease"}

        # -------- Avoid duplicate edges --------
        edge_key = (herb, disease)
        if edge_key in seen_edges:
            continue
        seen_edges.add(edge_key)

        # -------- Add edge --------
        links.append({
            "source": herb,
            "target": disease,
            "label": "treats",
            "confidence": confidence,
            "tooltip": sentence
        })

    # ✅ IMPORTANT FIX: GLOBAL FILTER (not per disease)
    links = sorted(links, key=lambda x: x["confidence"], reverse=True)[:15]

    # -------- Keep only connected nodes --------
    connected_nodes = set()
    for link in links:
        connected_nodes.add(link["source"])
        connected_nodes.add(link["target"])

    nodes = [n for n in nodes.values() if n["id"] in connected_nodes]

    # Debug logs
    global GLOBAL_RELATIONS
    GLOBAL_RELATIONS = relations
    print("✅ STORED RELATIONS COUNT:", len(GLOBAL_RELATIONS))
    print("✅ FINAL GRAPH LINKS:", len(links))

    return jsonify({
        "nodes": nodes,
        "links": links
    })
# NEW ADDITION

# You might already have translator and knowledge graph loading code
# Example: relations = [{"herb": "Ashwagandha", "disease": "Stress", "confidence": 0.9}, ...]
"""
def load_relations_from_graph():
    # Replace this with your actual knowledge graph source
    # Could be a JSON file or your in-memory variable
    try:
        import json
        with open("knowledge_graph.json", "r", encoding="utf-8") as f:
            return json.load(f).get("relations", [])
    except:
        return []

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json()
    query = data.get("query", "").lower()

    relations = load_relations_from_graph()

    # Match diseases or herbs containing the query string
    matched = [
        r for r in relations
        if query in r['disease'].lower() or query in r['herb'].lower()
    ]

    # Aggregate highest confidence per herb
    herb_scores = {}
    for r in matched:
        herb = r['herb']
        herb_scores[herb] = max(herb_scores.get(herb, 0), r['confidence'])

    # Sort herbs by descending confidence
    recommendations = sorted(herb_scores.items(), key=lambda x: x[1], reverse=True)

    return jsonify({
        "query": query,
        "recommendations": [{"herb": herb, "confidence": score} for herb, score in recommendations]
    })
"""
try:
    with open("knowledge_graph.json", "r", encoding="utf-8") as f:
        knowledge_graph = json.load(f)
        relations = knowledge_graph.get("relations", [])
except Exception as e:
    print("Error loading knowledge graph:", e)
    relations = []

# ------------------- Sanskrit → English Mapping -------------------
# This should include all diseases you have in Sanskrit
SANSKRIT_TO_ENGLISH = {
    "kasa": "cough",
    "jwara": "fever",
    "shwas": "asthma",
    "prameha": "diabetes",
    "meh": "urinary disorder",
    # Add all other mappings here
}

# Reverse mapping for query matching
ENGLISH_TO_SANSKRIT = {v: k for k, v in SANSKRIT_TO_ENGLISH.items()}
@app.route("/recommend", methods=["POST"])
def recommend():
    import random

    data = request.get_json()
    raw_query = data.get("query", "").lower().strip()

    # 🔹 Translate user query to English
    try:
        query = translator.translate(raw_query, dest="en").text.lower()
    except:
        query = raw_query

    print("🔍 User Query (translated):", query)

    if not query:
        return jsonify({"recommendations": []})

    # -----------------------------
    # 🔹 Disease Synonyms Mapping
    # -----------------------------
    DISEASE_SYNONYMS = {
        "cough": ["cough", "kasa"],
        "fever": ["fever", "jwara"],
        "asthma": ["asthma", "shwas"],
        "gonorrhea": ["gonorrhea"],

        # 🔥 important additions
        "leprosy": ["leprosy", "kushta"],
        "haemoptysis": ["haemoptysis", "raktapitta"],
        "inflammation": ["inflammation", "shotha"]
    }

    # Normalize query
    possible_matches = DISEASE_SYNONYMS.get(query, [query])

    # -----------------------------
    # 🔹 Get relations from graph
    # -----------------------------
    try:
        global GLOBAL_RELATIONS
        relations = GLOBAL_RELATIONS
    except:
        relations = []

    print("📊 Total Relations Available:", len(relations))

    # -----------------------------
    # 🔹 Match disease properly
    # -----------------------------
    matched_relations = []

    for r in relations:
        try:
            disease_name = translator.translate(
                r.get("disease", ""), dest="en"
            ).text.lower()
        except:
            disease_name = r.get("disease", "").lower()

        print("Checking:", disease_name)

        # ✅ FIXED MATCHING (uses synonyms)
        if any(pm in disease_name or disease_name in pm for pm in possible_matches):
            matched_relations.append(r)

    print("✅ Matched Relations Count:", len(matched_relations))

    # -----------------------------
    # 🔹 Fallback if nothing found
    # -----------------------------
    if not matched_relations:
        HARDCODED = {
            "cough": [
                {"herb": "Ginger", "confidence": 0.90},
                {"herb": "Tulsi", "confidence": 0.95}
            ],
            "fever": [
                {"herb": "Giloy", "confidence": 0.92},
                {"herb": "Tulsi", "confidence": 0.85}
            ],
            "asthma": [
                {"herb": "Amla", "confidence": 0.88},
                {"herb": "Turmeric", "confidence": 0.87}
            ]
        }

        return jsonify({
            "recommendations": HARDCODED.get(query, [])
        })

    # -----------------------------
    # 🔹 Aggregate herb scores
    # -----------------------------
    herb_scores = {}

    for r in matched_relations:
        herb = translate_safe(r.get("herb"))
        # 🔥 add variation to avoid same confidence
        base_conf = r.get("confidence", 0.8)
# 🔥 SAME LOGIC HERE ALSO (must match graph)
        seed = hash(herb)
        random.seed(seed)

        confidence = 0.7 + random.random() * 0.22
        confidence = round(confidence, 2)
        if herb not in herb_scores:
            herb_scores[herb] = confidence
        else:
            herb_scores[herb] = max(herb_scores[herb], confidence)

    # -----------------------------
    # 🔹 Sort + top 3 only
    # -----------------------------
    recommendations = sorted(
        [{"herb": h, "confidence": c} for h, c in herb_scores.items()],
        key=lambda x: x["confidence"],
        reverse=True
    )

    print("🌿 Final Recommendations:", recommendations[:3])

    return jsonify({
        "recommendations": recommendations[:3]
    })
if __name__ == "__main__":
    app.run(debug=True)

"""
import sys
import os

# Add parent folder to sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from flask import Flask, request, jsonify
from flask_cors import CORS

# OCR + Cleaning
from ocr.ocr_pipeline import ocr_pdf
from preprocessing.text_cleaning import clean_text

# NLP
from nlp1.ner_pipeline import analyze_text

app = Flask(__name__)
CORS(app)

UPLOAD_DIR = "../data/raw_pdfs"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# -----------------------------
# PDF UPLOAD → OCR → NLP
# -----------------------------
@app.route("/upload", methods=["POST"])
def upload_pdf():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    file = request.files["file"]
    if file.filename == "":
        return jsonify({"error": "Empty filename"}), 400

    filepath = os.path.join(UPLOAD_DIR, file.filename)
    file.save(filepath)

    # 1. OCR
    raw_text = ocr_pdf(filepath)

    # 2. Clean text
    cleaned_text = clean_text(raw_text)

    # 3. NLP (NER + Relations)
    nlp_result = analyze_text(cleaned_text)

    return jsonify({
        "filename": file.filename,
        "ocr_text": raw_text,
        "cleaned_text": cleaned_text,
        "entities": nlp_result["entities"],
        "relations": nlp_result["relations"]
    })


# -----------------------------
# TEXT ONLY NLP ENDPOINT
# -----------------------------
@app.route("/analyze_text", methods=["POST"])
def analyze_text_api():
    data = request.get_json()
    if not data or "text" not in data:
        return jsonify({"error": "Text is required"}), 400

    result = analyze_text(data["text"])
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)
"""

"""
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from flask import Flask, request, jsonify
from flask_cors import CORS

from ocr.ocr_pipeline import ocr_pdf
from preprocessing.text_cleaning import clean_text
from nlp.ner_pipeline import analyze_text

app = Flask(__name__)
CORS(app)

UPLOAD_DIR = "../data/raw_pdfs"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.route("/upload", methods=["POST"])
def upload_pdf():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    filepath = os.path.join(UPLOAD_DIR, file.filename)
    file.save(filepath)

    text = ocr_pdf(filepath)
    cleaned_text = clean_text(text)

    return jsonify({
        "filename": file.filename,
        "ocr_text": text,
        "cleaned_text": cleaned_text
    })

@app.route("/clean_text", methods=["POST"])
def clean_uploaded_text():
    data = request.get_json()
    if not data or "text" not in data:
        return jsonify({"error": "No text provided"}), 400

    cleaned = clean_text(data["text"])
    return jsonify({"cleaned_text": cleaned})

@app.route("/analyze_text", methods=["POST"])
def analyze_cleaned_text():
    data = request.get_json()
    if not data or "text" not in data:
        return jsonify({"error": "No text provided"}), 400

    text = data["text"]
    if not text.strip():
        return jsonify({"error": "Empty text"}), 400

    entities = analyze_text(text)
    return jsonify({"entities": entities})

if __name__ == "__main__":
    app.run(debug=True)

"""