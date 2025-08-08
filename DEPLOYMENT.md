# Deployment Guide

## Docker Deployment Options

### Option 1: Frontend Only (Lightweight)
```bash
# Build frontend container
docker build -t bluffball-frontend .

# Run frontend on port 3000
docker run -p 3000:80 bluffball-frontend
```

### Option 2: Full Stack with Docker Compose
```bash
# Build and start both frontend and backend
docker-compose up --build

# Access application:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:8000
```

### Option 3: Separate Service Deployment

#### Frontend Service
```bash
docker build -t bluffball-frontend .
docker run -d --name frontend -p 3000:80 bluffball-frontend
```

#### Backend Service
```bash
cd python-backend
docker build -t bluffball-backend .
docker run -d --name backend -p 8000:8000 bluffball-backend
```

## Development Mode

### Frontend Development
```bash
npm run dev
# Runs Vite dev server with hot reload
```

### Backend Development (Python)
```bash
cd python-backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Removed Components

The following server-side components were removed during containerization:
- Node.js Express backend (`server/` directory)
- Database ORM configuration (Drizzle setup)
- Server-side authentication and session management
- Integrated backend routing

## Environment Variables

### Frontend
- `NODE_ENV`: production/development
- `VITE_API_URL`: External service base URL

### Backend (Python)
- `ENV`: production/development
- `CORS_ORIGINS`: Allowed frontend origins

## Architecture Benefits

1. **Service Separation**: Frontend and backend can be scaled independently
2. **Technology Flexibility**: Can use different languages for different services
3. **Deployment Options**: Multiple deployment strategies available
4. **Development Speed**: Fast frontend development with Vite HMR
5. **Production Ready**: Nginx serving optimized static assets