import tensorflow as tf
import numpy as np
from PIL import Image
import io, json, os

# ── PATHS ──────────────────────────────────────────────────────────────────
BASE_DIR   = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLASS_PATH = os.path.join(BASE_DIR, "model", "class_names.json")
MODEL_PATH = os.path.join(BASE_DIR, "model", "plant_disease_model.h5")

# ── LAZY GLOBALS ───────────────────────────────────────────────────────────
_vit_pipe      = None
_disease_model = None
_class_names   = None

LEAF_KEYWORDS = [
    "leaf", "plant", "flower", "herb", "tree", "shrub",
    "tomato", "potato", "corn", "apple", "grape", "crop",
    "vegetation", "foliage", "botanical", "cabbage",
    "cucumber", "pepper", "strawberry", "orange"
]

# ── LAZY LOADERS ───────────────────────────────────────────────────────────
def get_vit():
    global _vit_pipe
    if _vit_pipe is None:
        try:
            print("🔄 Loading ViT...")
            from transformers import pipeline
            _vit_pipe = pipeline(
                "image-classification",
                model="google/vit-base-patch16-224"
            )
            print("✅ ViT loaded!")
        except Exception as e:
            print(f"⚠️ ViT failed: {e}")
            _vit_pipe = "unavailable"
    return _vit_pipe

def get_model():
    global _disease_model, _class_names
    if _disease_model is None:
        try:
            print("🔄 Loading MobileNetV2...")

            # Download from HF Hub if not exists
            if not os.path.exists(MODEL_PATH):
                from huggingface_hub import hf_hub_download
                os.makedirs(os.path.join(BASE_DIR, "model"), exist_ok=True)
                hf_hub_download(
                    repo_id="vinay1975/crop-disease-model",
                    filename="plant_disease_model.h5",
                    local_dir=os.path.join(BASE_DIR, "model")
                )

            _disease_model = tf.keras.models.load_model(MODEL_PATH)
            print("✅ MobileNetV2 loaded!")
        except Exception as e:
            print(f"❌ Model load failed: {e}")
            _disease_model = "unavailable"

    if _class_names is None:
        try:
            with open(CLASS_PATH) as f:
                _class_names = json.load(f)
        except Exception as e:
            print(f"❌ Class names failed: {e}")
            _class_names = []

    return _disease_model, _class_names

# ── TREATMENTS ─────────────────────────────────────────────────────────────
TREATMENTS = {
    "Early_Blight":  "Apply Mancozeb fungicide every 7-10 days.",
    "Late_Blight":   "Use Metalaxyl fungicide. Remove infected plants.",
    "Leaf_Mold":     "Improve ventilation. Apply copper-based fungicide.",
    "Mosaic_Virus":  "Remove infected plants. Control aphids with neem oil.",
    "Leaf_Spot":     "Apply Copper oxychloride spray every 10 days.",
    "Rust":          "Apply Propiconazole fungicide.",
    "Scab":          "Use Captan fungicide before rainfall.",
    "Blight":        "Apply Mancozeb. Ensure proper drainage.",
    "Healthy":       "Your crop looks healthy! Maintain regular care."
}

PREVENTIONS = {
    "Early_Blight":  "Rotate crops. Avoid overhead irrigation.",
    "Late_Blight":   "Use resistant varieties. Avoid wet foliage.",
    "Leaf_Mold":     "Maintain low humidity. Space plants for airflow.",
    "Mosaic_Virus":  "Use virus-free seeds. Control insect vectors.",
    "Leaf_Spot":     "Use certified seeds. Practice crop rotation.",
    "Rust":          "Plant resistant varieties. Remove volunteer plants.",
    "Scab":          "Plant resistant varieties. Prune for air circulation.",
    "Blight":        "Use certified seeds. Practice 3-year crop rotation.",
    "Healthy":       "Continue regular watering and monitoring."
}

# ── STAGE 1 — LEAF CHECK ───────────────────────────────────────────────────
def is_leaf_image(image_bytes):
    try:
        vit = get_vit()
        if vit == "unavailable":
            return True  # Skip if ViT unavailable

        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        predictions = vit(img)
        print("ViT predictions:", predictions)

        for pred in predictions[:5]:
            label = pred.get("label", "").lower()
            score = pred.get("score", 0)
            for keyword in LEAF_KEYWORDS:
                if keyword in label and score > 0.05:
                    print(f"✅ Leaf: {label} ({score:.2f})")
                    return True

        print("❌ Not a leaf")
        return False

    except Exception as e:
        print("ViT error:", str(e))
        return True  # Allow if error

# ── STAGE 2 — DISEASE PREDICT ─────────────────────────────────────────────
def predict_disease(image_bytes):

    # Leaf check
    if not is_leaf_image(image_bytes):
        return {
            "is_leaf":    False,
            "crop":       "Unknown",
            "disease":    "Not a Leaf Image",
            "confidence": 0,
            "severity":   "NONE",
            "treatment":  "Please upload a clear photo of a plant leaf.",
            "prevention": "Make sure leaf fills most of the image frame.",
            "is_healthy": False
        }

    # Load model
    model, class_names = get_model()
    if model == "unavailable":
        return {
            "is_leaf":    True,
            "crop":       "Unknown",
            "disease":    "Model unavailable",
            "confidence": 0,
            "severity":   "LOW",
            "treatment":  "Model not loaded. Please try again.",
            "prevention": "Contact support.",
            "is_healthy": False
        }

    try:
        img  = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        img  = img.resize((224, 224))
        arr  = np.array(img) / 255.0
        arr  = np.expand_dims(arr, axis=0)

        preds      = model.predict(arr)
        confidence = float(np.max(preds))
        class_idx  = int(np.argmax(preds))
        raw_name   = class_names[class_idx]

        parts   = raw_name.split("___")
        crop    = parts[0].replace("_", " ")
        disease = parts[1].replace("_", " ") if len(parts) > 1 else raw_name

        is_healthy = "healthy" in disease.lower()
        severity   = "NONE" if is_healthy else (
            "HIGH"   if confidence > 0.80 else
            "MEDIUM" if confidence > 0.50 else "LOW"
        )

        treatment  = next((v for k, v in TREATMENTS.items()  if k.lower() in disease.lower()), "Consult local agricultural officer.")
        prevention = next((v for k, v in PREVENTIONS.items() if k.lower() in disease.lower()), "Practice crop rotation and use certified seeds.")

        return {
            "is_leaf":    True,
            "crop":       crop,
            "disease":    disease,
            "confidence": round(confidence * 100, 2),
            "severity":   severity,
            "treatment":  treatment,
            "prevention": prevention,
            "is_healthy": is_healthy
        }

    except Exception as e:
        print("Predict error:", str(e))
        return {
            "is_leaf":    True,
            "crop":       "Unknown",
            "disease":    "Prediction Failed",
            "confidence": 0,
            "severity":   "LOW",
            "treatment":  f"Error: {str(e)}",
            "prevention": "Please try again.",
            "is_healthy": False
        }