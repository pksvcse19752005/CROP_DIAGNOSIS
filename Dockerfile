FROM python:3.10-slim

WORKDIR /app

# Install Node.js
RUN apt-get update && apt-get install -y \
    nodejs \
    npm \
    libgl1-mesa-glx \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Install & build React frontend
COPY frontend/ ./frontend/
RUN cd frontend && npm install
RUN cd frontend && npm run build

# Check if build folder was created
RUN ls -la frontend/

# Install Python dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ .

# Copy React build into static folder
RUN mkdir -p static
RUN cp -r frontend/build/. ./static/ || echo "Build folder copy failed!"

# Create uploads folder
RUN mkdir -p uploads

# Run FastAPI
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "7860"]
