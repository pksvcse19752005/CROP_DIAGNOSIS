FROM python:3.10-slim

WORKDIR /app

# ✅ Install system dependencies (for TensorFlow/Node/ML)
RUN apt-get update && apt-get install -y \
    curl \
    build-essential \
    libgl1 \
    libglib2.0-0 \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

# ✅ Check node
RUN node --version && npm --version

# ✅ Frontend build
COPY frontend/package.json ./frontend/
COPY frontend/package-lock.json ./frontend/
RUN cd frontend && npm install

COPY frontend/ ./frontend/
RUN cd frontend && NODE_OPTIONS=--max-old-space-size=4096 npm run build

# ✅ Backend setup - FIXED PyTorch FIRST
COPY backend/requirements.txt .

# 🔥 Install PyTorch CPU >=2.4 + transformers BEFORE requirements
RUN pip install --upgrade pip
RUN pip install --no-cache-dir torch>=2.4.0 --index-url https://download.pytorch.org/whl/cpu
RUN pip install --no-cache-dir transformers accelerate

# Now safe requirements install (no downgrade)
RUN pip install --no-cache-dir -r requirements.txt -v

COPY backend/ ./

# ✅ Static files
RUN mkdir -p static
RUN cp -r frontend/dist/. ./static/

RUN mkdir -p uploads

# ✅ Expose for Render
EXPOSE 7860

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860", "--log-level", "debug"]

