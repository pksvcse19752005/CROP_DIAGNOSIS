FROM python:3.10-slim

WORKDIR /app

# Install Node.js 20 (required for Vite 7)
RUN apt-get update && apt-get install -y \
    curl \
    libgl1 \
    libglib2.0-0 \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

# Check versions
RUN node --version && npm --version

# Copy & install frontend
COPY frontend/package.json ./frontend/
COPY frontend/package-lock.json ./frontend/
RUN cd frontend && npm install

# Copy frontend source & build
COPY frontend/ ./frontend/
RUN cd frontend && NODE_OPTIONS=--max-old-space-size=4096 npm run build

# Install Python dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend
COPY backend/ .

# Copy Vite dist to static
RUN mkdir -p static
RUN cp -r frontend/dist/. ./static/

# Create uploads folder
RUN mkdir -p uploads

CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "7860"]
