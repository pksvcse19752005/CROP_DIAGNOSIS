import random
import json
import os

# ── Fix path issue ─────────────────────────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

with open(os.path.join(BASE_DIR, "disease_info.json")) as f:
    DISEASE_INFO = json.load(f)

DISEASES = list(DISEASE_INFO.keys())

def predict_disease(image_bytes):
    disease_name = random.choice(DISEASES)
    confidence = round(random.uniform(85, 99), 2)
    info = DISEASE_INFO[disease_name]

    parts = disease_name.split("___")
    crop = parts[0]
    disease = parts[1].replace("_", " ") if len(parts) > 1 else "Unknown"

    return {
        "crop": crop,
        "disease": disease,
        "confidence": confidence,
        "severity": info.get("severity", "MEDIUM"),
        "treatment": info.get("treatment", "Consult local agricultural officer"),
        "prevention": info.get("prevention", "Maintain proper field hygiene"),
        "is_healthy": "healthy" in disease.lower()
    }