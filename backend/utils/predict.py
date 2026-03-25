import tensorflow as tf
import numpy as np
from PIL import Image
import io, json, os
from transformers import pipeline
import torch
from huggingface_hub import hf_hub_download

# ── PATHS ──────────────────────────────────────────────────────────────────
BASE_DIR   = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLASS_PATH = os.path.join(BASE_DIR, "model", "class_names.json")
INFO_PATH  = os.path.join(BASE_DIR, "disease_info.json")

# ── LEAF KEYWORDS ──────────────────────────────────────────────────────────
LEAF_KEYWORDS = [
    "leaf", "plant", "flower", "herb", "tree", "shrub",
    "tomato", "potato", "corn", "apple", "grape", "crop",
    "vegetation", "foliage", "botanical", "cabbage",
    "cucumber", "pepper", "strawberry", "raspberry",
    "orange", "lemon", "fig", "daisy", "dandelion",
    "sunflower", "tulip", "rose", "fern", "moss"
]

# ── DOWNLOAD MODEL FROM HF HUB ─────────────────────────────────────────────
MODEL_PATH = os.path.join(BASE_DIR, "model", "plant_disease_model.h5")

if not os.path.exists(MODEL_PATH):
    print("🔄 Downloading model from HF Hub...")
    os.makedirs(os.path.join(BASE_DIR, "model"), exist_ok=True)
    MODEL_PATH = hf_hub_download(
        repo_id="vinay1975/crop-disease-model",   # ✅ Your HF model repo
        filename="plant_disease_model.h5",
        local_dir=os.path.join(BASE_DIR, "model")
    )
    print("✅ Model downloaded!")

# ── LOAD MODELS ────────────────────────────────────────────────────────────
print("🔄 Loading Google ViT leaf detector...")
vit_pipe = pipeline(
    "image-classification",
    model="google/vit-base-patch16-224"
)
print("✅ Google ViT loaded!")

print("🔄 Loading MobileNetV2 disease model...")
disease_model = tf.keras.models.load_model(MODEL_PATH)
print("✅ MobileNetV2 loaded!")

with open(CLASS_PATH) as f:
    CLASS_NAMES = json.load(f)

with open(INFO_PATH) as f:
    DISEASE_INFO = json.load(f)

# ── STAGE 1 — VIT LEAF DETECTION ──────────────────────────────────────────
def is_leaf_image(image_bytes):
    try:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        predictions = vit_pipe(img)
        print("ViT predictions:", predictions)

        for pred in predictions[:5]:
            label = pred.get("label", "").lower()
            score = pred.get("score", 0)
            for keyword in LEAF_KEYWORDS:
                if keyword in label and score > 0.05:
                    print(f"✅ Leaf detected: {label} ({score:.2f})")
                    return True

        print("❌ Not a leaf image")
        return False

    except Exception as e:
        print("ViT error:", str(e))
        return True

# ── STAGE 2 — MOBILENETV2 DISEASE PREDICTION ──────────────────────────────
def predict_disease(image_bytes):

    if not is_leaf_image(image_bytes):
        return {
            "crop":       "Unknown",
            "disease":    "Not a Leaf Image",
            "confidence": 0,
            "severity":   "NONE",
            "treatment":  "Please upload a clear photo of a plant leaf.",
            "prevention": "Make sure the leaf fills most of the image frame.",
            "is_healthy": False,
            "is_leaf":    False
        }

    img       = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img       = img.resize((224, 224))
    arr       = np.array(img) / 255.0
    arr       = np.expand_dims(arr, axis=0)

    preds      = disease_model.predict(arr)
    confidence = float(np.max(preds))
    class_idx  = int(np.argmax(preds))
    raw_name   = CLASS_NAMES[class_idx]

    parts   = raw_name.split("___")
    crop    = parts[0]
    disease = parts[1].replace("_", " ") if len(parts) > 1 else "Unknown"
    info    = DISEASE_INFO.get(raw_name, {})

    return {
        "crop":       crop,
        "disease":    disease,
        "confidence": round(confidence * 100, 2),
        "severity":   info.get("severity", "MEDIUM"),
        "treatment":  info.get("treatment", "Consult local agricultural officer"),
        "prevention": info.get("prevention", "Maintain proper field hygiene"),
        "is_healthy": "healthy" in disease.lower(),
        "is_leaf":    True
    }
