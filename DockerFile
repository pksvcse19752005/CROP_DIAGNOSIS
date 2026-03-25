FROM python:3.10-slim

WORKDIR /app

# Install Node.js to build React
RUN apt-get update && apt-get install -y nodejs npm

# Install & build frontend
COPY frontend/ ./frontend/
RUN cd frontend && npm install && npm run build

# Install backend dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY backend/ .

# Copy built React into backend static folder
RUN cp -r frontend/build ./static

# Run FastAPI
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "7860"]
