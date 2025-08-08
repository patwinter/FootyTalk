# AFL Wisdom Service - Python Backend

External Python FastAPI service for generating AFL commentary wisdom and providing latest AFL results.

## Setup

1. Install Python dependencies:
```bash
cd python-backend
pip install -r requirements.txt
```

2. Run the service:
```bash
python main.py
```

The service will run on `http://localhost:8000`

## API Endpoints

- `GET /api/teams` - Get all AFL teams
- `POST /api/wisdom/generate` - Generate wisdom based on team and response type
- `GET /api/afl-results` - Get latest AFL results
- `GET /docs` - FastAPI interactive documentation

## Features

- **External Service Architecture**: Standalone Python backend separate from frontend
- **Type Safety**: Pydantic models for request/response validation
- **CORS Enabled**: Ready for frontend integration
- **Comprehensive Wisdom**: Multiple response types (season prospects, match results, injury issues)
- **Mock AFL Data**: Realistic AFL teams and match results for testing

## Integration

Frontend should call this service instead of the Node.js backend for AFL-specific functionality.