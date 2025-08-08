# BluffBall - AFL Phrase Generator

A lightweight React frontend application that generates Australian Football League (AFL) commentary wisdom inspired by the classic IT Crowd joke "The thing about Arsenal, they always try to walk it in."

## Architecture

**Frontend-Only Approach with External Services**
- **React Frontend**: Lightweight single-page application
- **External Services**: Calls separate Python FastAPI backend services
- **Fallback System**: Mock data when external services unavailable
- **Containerized**: Docker support for both frontend and backend

## Quick Start

### Development Mode (Frontend Only)
```bash
npm run dev
```

### Docker Deployment

#### Option 1: Frontend Only
```bash
docker build -t bluffball-frontend .
docker run -p 3000:80 bluffball-frontend
```

#### Option 2: Full Stack with Docker Compose
```bash
docker-compose up --build
```

This will start:
- Frontend on port 3000
- Python backend on port 8000

## Project Structure

```
├── client/                 # React frontend
├── python-backend/         # Python FastAPI service
├── shared/                 # Shared TypeScript types
├── docker/                 # Docker configuration
├── Dockerfile              # Frontend container
└── docker-compose.yml     # Multi-service setup
```

## Features

- **Team Selection**: Choose from all 18 AFL teams
- **Response Types**: Season prospects, match results, injury issues
- **External API Integration**: Configurable service endpoints
- **Fallback Mechanisms**: Works offline with mock data
- **Responsive Design**: Mobile-first approach
- **Social Sharing**: Copy and share generated wisdom

## Environment Configuration

The frontend can be configured to call different external services:

```typescript
export const EXTERNAL_API_CONFIG = {
  AFL_WISDOM_SERVICE: "http://localhost:8000",
  // Add more services as needed
};
```

## Removed Files

The following server-side files were removed in the containerization process:
- `server/` directory (Node.js backend)
- Database configurations (Drizzle ORM setup)
- Express.js dependencies
- Server-side authentication

The application now uses a pure frontend approach with external service calls.