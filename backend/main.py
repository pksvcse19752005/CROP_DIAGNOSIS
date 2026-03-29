print("🚀 GRAMVIKASH Starting...")
from fastapi import FastAPI, File, UploadFile, HTTPException, Depends, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
import os, uuid
from dotenv import load_dotenv
import google.generativeai as genai

from database.db import engine, get_db
from database.models import Base
from database import crud
from utils.predict import predict_disease

load_dotenv()

# ── GEMINI SETUP ───────────────────────────────────────────────────────────
GEMINI_KEY = os.getenv("GEMINI_API_KEY", "")
genai.configure(api_key=GEMINI_KEY)

Base.metadata.create_all(bind=engine)
os.makedirs("uploads", exist_ok=True)

app = FastAPI(title="🌾 GRAMVIKASH API", version="1.0.0")
@app.on_event("startup")
def startup_event():
    print("🚀 Startup started")

    try:
        print("Checking files...")
        print(os.listdir())

        if os.path.exists("model"):
            print("✅ Model folder found:", os.listdir("model"))
        else:
            print("❌ Model folder NOT found")

        print("✅ Startup completed!")

    except Exception as e:
        print("❌ Startup error:", str(e))

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── ROUTES ─────────────────────────────────────────────────────────────────

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/diagnose")
async def diagnose(
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    if not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    image_bytes = await image.read()
    filename = f"{uuid.uuid4()}_{image.filename}"
    image_path = f"uploads/{filename}"
    with open(image_path, "wb") as f:
        f.write(image_bytes)
    result = predict_disease(image_bytes)
    record = crud.save_diagnosis(db, result, image_path)
    result["id"] = record.id
    result["created_at"] = str(record.created_at)
    return result

@app.get("/history")
def get_history(db: Session = Depends(get_db)):
    return crud.get_all_diagnoses(db)

@app.get("/history/{id}")
def get_diagnosis(id: int, db: Session = Depends(get_db)):
    record = crud.get_diagnosis_by_id(db, id)
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")
    return record

@app.post("/emergency")
def save_emergency_alert(
    situation: str,
    latitude: str,
    longitude: str,
    place: str = "Unknown",
    db: Session = Depends(get_db)
):
    data = {
        "situation": situation,
        "latitude": latitude,
        "longitude": longitude,
        "place": place
    }
    record = crud.save_emergency(db, data)
    return {"status": "Alert saved!", "id": record.id}

@app.get("/emergency/history")
def get_emergency_history(db: Session = Depends(get_db)):
    return crud.get_all_emergencies(db)

@app.post("/chatbot")
async def chatbot(
    message: str = Body(..., embed=True),
    lang: str = Body("en-IN", embed=True)
):
    try:
        gemini = genai.GenerativeModel("gemini-2.5-flash")
        lang_name = {
            "te-IN": "Telugu",
            "hi-IN": "Hindi",
            "kn-IN": "Kannada",
            "en-IN": "English"
        }.get(lang, "English")

        prompt = f"""You are GRAMVIKASH - AI assistant for Indian farmers.
You help with government schemes, crop diseases, and farming tips.

IMPORTANT RULES:
- Reply ONLY in {lang_name} language
- Keep answer short and simple (2-4 sentences)
- Be warm and friendly to farmers
- Always mention helpline if available
- If asked outside farming topics, politely redirect

GOVERNMENT SCHEMES KNOWLEDGE:
- PM-KISAN: ₹6,000/year in 3 installments. Apply at pmkisan.gov.in
- PMFBY: Crop insurance at 1.5-2% premium. Apply at bank before sowing
- Kisan Credit Card: ₹3 lakh loan at 4% interest. Apply at any bank
- PM Kusum: 90% solar pump subsidy. Apply at state DISCOM office
- SMAM: 40-50% subsidy on tractors. Apply at District Agriculture Office
- Soil Health Card: Free soil testing. Contact local KVK
- PM Maan Dhan: ₹3,000/month pension after 60. Register at CSC
- eNAM: Online crop selling platform. Register at enam.gov.in

CROP DISEASES:
- Tomato Late Blight: Apply Mancozeb fungicide every 7 days
- Potato Early Blight: Spray Chlorothalonil fungicide
- Corn Rust: Apply Propiconazole fungicide
- Apple Scab: Use Captan fungicide before rain

Farmer Question: {message}"""

        response = gemini.generate_content(prompt)
        return {"reply": response.text}

    except Exception as e:
        print("Gemini error:", str(e))
        return {"reply": f"Error: {str(e)}"}

# ── SERVE REACT FRONTEND ───────────────────────────────────────────────────
# ✅ Must be at the BOTTOM — after all API routes!
if os.path.exists("static"):
    app.mount("/", StaticFiles(directory="static", html=True), name="static")

    @app.get("/{full_path:path}")
    def serve_react(full_path: str):
        return FileResponse("static/index.html")

# ── RUN ────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 7860))  # ✅ 7860 for HF Spaces
    uvicorn.run(app, host="0.0.0.0", port=port)
