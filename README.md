# Design Bridge: Component Synchronization Tool

## Project Overview
Design Bridge is an AI-powered tool that helps synchronize design components across different platforms, with a focus on extracting and mapping UI components from design files.

## Project Structure
- `/frontend`: Next.js React frontend
- `/backend`: Python FastAPI backend
- `/docs`: Project documentation
- `/scripts`: Utility scripts

## Prerequisites
- Node.js 18+
- Python 3.9+
- Docker (optional)

## Local Development Setup

### Frontend
1. Navigate to `/frontend/design-bridge-frontend`
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`

### Backend
1. Navigate to `/backend`
2. Create a virtual environment: `python3 -m venv venv`
3. Activate venv: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Run server: `uvicorn main:app --reload`

## Docker Deployment
1. Ensure Docker is installed
2. Run: `docker-compose up --build`

## Key Features
- AI-powered component extraction
- Design file parsing
- Component mapping visualization
- WebSocket real-time updates

## Configuration
Create `.env` files in respective directories with:
- `OPENAI_API_KEY`
- `FIGMA_ACCESS_TOKEN`

## Roadmap
- [ ] Implement AI component extraction
- [ ] Build mapping visualization
- [ ] Add Figma API integration
- [ ] Develop real-time sync mechanisms

## Contributing
Please read CONTRIBUTING.md for details on our code of conduct and the process for submitting pull requests.