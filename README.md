# AI Negotiation Strategist

A full-stack AI-powered negotiation coaching application built with Next.js, NestJS, and OpenAI API.

## Features

- **Power Dynamics Analysis** - Analyze leverage points and BATNA
- **Tactical Approach** - Strategic recommendations for negotiations
- **Script Suggestions** - Ready-to-use negotiation scripts
- **Risk Warning** - Identify pitfalls and red flags
- **Confidence Level** - Visual success probability meter

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** NestJS, TypeScript
- **AI:** OpenAI GPT-4 API

## Project Structure

```
ai-negotiation-strategist/
├── frontend/          # Next.js application
│   ├── src/
│   │   └── app/      # App router pages
│   └── public/
└── backend/           # NestJS application
    ├── src/
    │   ├── modules/
    │   │   ├── negotiation/
    │   │   └── openai/
    │   └── main.ts
    └── .env.example
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key (get from https://platform.openai.com/api-keys)

### Backend Setup

1. Navigate to the backend directory:
   
```
bash
   cd backend
   
```

2. Install dependencies:
   
```
bash
   npm install
   
```

3. Create a `.env` file (copy from `.env.example`):
   
```
bash
   cp .env.example .env
   
```

4. Add your OpenAI API key to `.env`:
   
```
   OPENAI_API_KEY=sk-your-api-key-here
   
```

5. Start the backend server:
   
```bash
   npm run start:dev
   
```

   The backend will run on http://localhost:3001

### Frontend Setup

1. Navigate to the frontend directory:
   
```
bash
   cd frontend
   
```

2. Install dependencies:
   
```
bash
   npm install
   
```

3. Start the development server:
   
```
bash
   npm run dev
   
```

   The frontend will run on http://localhost:3000

## API Endpoints

### POST /api/negotiation/analyze

Analyzes a negotiation scenario and returns strategic insights.

**Request:**
```
json
{
  "scenario": "Your negotiation scenario here...",
  "type": "saas" | "salary" | "vendor" | "partnership" | "generic"
}
```

**Response:**
```
json
{
  "power": {
    "title": "Power Dynamics Analysis",
    "content": "<ul><li>...</li></ul>"
  },
  "tactical": {
    "title": "Tactical Approach",
    "content": "<ul><li>...</li></ul>"
  },
  "script": {
    "title": "Script Suggestions",
    "content": "<div class='script-box'>...</div>"
  },
  "risk": {
    "title": "Risk Warning",
    "content": "<ul><li>...</li></ul>"
  },
  "confidence": {
    "percent": 75,
    "factors": "<ul><li>...</li></ul>"
  }
}
```

## Demo Scenarios

The application includes pre-built demo scenarios:
- SaaS Contract Renewal
- Salary Negotiation
- Vendor Contract
- Partnership Deal

## License

MIT
