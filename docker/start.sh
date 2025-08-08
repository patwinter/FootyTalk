#!/bin/bash

# Start Python FastAPI backend in background
cd /app/backend
uvicorn main:app --host 0.0.0.0 --port 8000 &

# Start nginx frontend server
nginx -g "daemon off;"