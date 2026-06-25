def extract_relations(doc):
    relations = []

    sentences = list(doc.sents)

    for sent in sentences:
        herbs = []
        diseases = []
        treatments = []

        for ent in sent.ents:
            if ent.label_ == "HERB":
                herbs.append(ent.text)
            elif ent.label_ == "DISEASE":
                diseases.append(ent.text)
            elif ent.label_ == "TREATMENT":
                treatments.append(ent.text)

        # If herbs & diseases occur in same sentence → relation
        for h in herbs:
            for d in diseases:
                relations.append({
                    "herb": h,
                    "disease": d,
                    "treatment": treatments[0] if treatments else None,
                    "context": "sentence-level",
                    "sentence": sent.text.strip()
                })

    return relations
