from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from sqlalchemy.sql import func
from database.db import Base
from datetime import datetime, timezone, timedelta

class DiagnosisRecord(Base):
    __tablename__ = "diagnoses"

    id         = Column(Integer, primary_key=True, index=True)
    crop       = Column(String(100))
    disease    = Column(String(200))
    confidence = Column(Float)
    severity   = Column(String(20))
    treatment  = Column(Text)
    prevention = Column(Text)
    image_path = Column(String(300), nullable=True)
    is_healthy = Column(String(10))
    created_at = Column(DateTime, default=lambda: datetime.now(timezone(timedelta(hours=5, minutes=30))))
class EmergencyRecord(Base):
    __tablename__ = "emergencies"
    id         = Column(Integer, primary_key=True, index=True)
    situation  = Column(String(100))
    latitude   = Column(String(20))
    longitude  = Column(String(20))
    place      = Column(String(300))
    status     = Column(String(20), default="sent")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone(timedelta(hours=5, minutes=30))))