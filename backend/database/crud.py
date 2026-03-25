from sqlalchemy.orm import Session
from database.models import DiagnosisRecord, EmergencyRecord

# ── DIAGNOSIS ──────────────────────────────────────────────────────────────
def save_diagnosis(db: Session, result: dict, image_path: str = None):
    record = DiagnosisRecord(
        crop       = result["crop"],
        disease    = result["disease"],
        confidence = result["confidence"],
        severity   = result["severity"],
        treatment  = result["treatment"],
        prevention = result["prevention"],
        image_path = image_path,
        is_healthy = str(result["is_healthy"]).lower()
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def get_all_diagnoses(db: Session, limit: int = 20):
    return db.query(DiagnosisRecord)\
             .order_by(DiagnosisRecord.created_at.desc())\
             .limit(limit).all()

def get_diagnosis_by_id(db: Session, id: int):
    return db.query(DiagnosisRecord)\
             .filter(DiagnosisRecord.id == id).first()

# ── EMERGENCY ──────────────────────────────────────────────────────────────
def save_emergency(db: Session, data: dict):
    record = EmergencyRecord(
        situation = data["situation"],
        latitude  = data["latitude"],
        longitude = data["longitude"],
        place     = data.get("place", "Unknown"),
        status    = "sent"
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def get_all_emergencies(db: Session, limit: int = 20):
    return db.query(EmergencyRecord)\
             .order_by(EmergencyRecord.created_at.desc())\
             .limit(limit).all()