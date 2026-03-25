from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os

# ── DATABASE PATH ──────────────────────────────────────────────────────────
os.makedirs("database", exist_ok=True)
DATABASE_URL = "sqlite:///./database/crop_diagnosis.db"

# ── ENGINE ─────────────────────────────────────────────────────────────────
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# ── SESSION ────────────────────────────────────────────────────────────────
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# ── BASE ───────────────────────────────────────────────────────────────────
Base = declarative_base()

# ── DEPENDENCY ─────────────────────────────────────────────────────────────
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()