# AI Negotiation Strategist - Full Stack Application

## Project Overview
- **Project Name:** AI Negotiation Strategist
- **Type:** Full-stack Web Application (Next.js + NestJS)
- **Core Functionality:** AI-powered negotiation coaching that uses OpenAI to analyze scenarios and provide strategic insights
- **Target Users:** Sales professionals, business leaders, negotiators, entrepreneurs

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** NestJS, TypeScript
- **AI:** OpenAI GPT-4 API
- **Database:** PostgreSQL with Prisma ORM (optional for demo)
- **API:** RESTful endpoints

## Architecture

```
ai-negotiation-strategist/
├── frontend/          # Next.js application
│   ├── src/
│   │   ├── app/       # App router pages
│   │   ├── components/# React components
│   │   ├── lib/      # Utilities
│   │   └── styles/   # Global styles
│   └── public/
└── backend/           # NestJS application
    ├── src/
    │   ├── modules/
    │   │   ├── negotiation/  # Negotiation analysis module
    │   │   └── openai/      # OpenAI service
    │   └── main.ts
    └── prisma/        # Database schema
```

## Features

### 1. Power Dynamics Analysis
- Identifies power imbalance factors
- Lists leverage points for both parties
- Assesses BATNA (Best Alternative to Negotiated Agreement)
- Evaluates relationship dynamics

### 2. Tactical Approach
- Recommended strategy selection
- Key tactics to employ
- Timing recommendations
- Pressure points

### 3. Script Suggestions
- Opening statement
- Key talking points
- Value proposition phrases
- Closing approaches
- Response templates for objections

### 4. Risk Warning
- Potential pitfalls
- Red flags to watch for
- What to avoid
- Worst-case scenarios

### 5. Confidence Level
- Visual progress bar (0-100%)
- Factors affecting confidence
- Recommendations to increase confidence

## UI/UX Specification

### Layout
- Single page with input form
- Results displayed as cards below
- Responsive design (mobile/tablet/desktop)

### Visual Design
- Dark theme with burnt orange (#ff6b35) accent
- Primary font: Playfair Display (headings), DM Sans (body)
- Smooth animations and transitions

## API Endpoints

### POST /api/analyze
Request:
```
json
{
  "scenario": "string",
  "type": "saas-renewal|salary|vendor|partnership|generic"
}
```

Response:
```
json
{
  "power": {
    "title": "Power Dynamics Analysis",
    "content": "string (HTML)"
  },
  "tactical": {
    "title": "Tactical Approach", 
    "content": "string (HTML)"
  },
  "script": {
    "title": "Script Suggestions",
    "content": "string (HTML)"
  },
  "risk": {
    "title": "Risk Warning",
    "content": "string (HTML)"
  },
  "confidence": {
    "percent": number,
    "factors": "string (HTML)"
  }
}
```

## OpenAI Prompt Strategy

The system uses a sophisticated prompt engineering approach:

1. **System Prompt:** Defines the AI's role as an expert negotiation strategist
2. **User Prompt:** Contains the scenario and specific analysis requirements
3. **Response Format:** Structured JSON for consistent parsing

## Acceptance Criteria
- [ ] Frontend loads without errors
- [ ] Backend connects to OpenAI API
- [ ] Analysis returns all 5 components
- [ ] Demo scenarios work correctly
- [ ] Responsive on all devices
- [ ] Error handling for API failures
