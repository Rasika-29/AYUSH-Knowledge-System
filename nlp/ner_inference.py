from language_detection import detect_script
from extractors import (
    extract_devanagari_entities,
    extract_tamil_entities,
    extract_urdu_entities
)

def extract_entities(sentence):
    script = detect_script(sentence)

    if script == "devanagari":
        return extract_devanagari_entities(sentence)
    elif script == "tamil":
        return extract_tamil_entities(sentence)
    elif script == "urdu":
        return extract_urdu_entities(sentence)
    else:
        return [], []
