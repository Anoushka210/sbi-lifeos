# SBI LifeOS 

> **Personal Financial Operating System** — Goal-first banking powered by multi-agent AI.

---

## The Problem

Banking products are tools. But people don't think in tools.

Nobody wakes up wanting an FD or a SIP. They want to study abroad, start a business, buy a home, or retire early. Traditional banking forces users to reverse-engineer their goals into products. LifeOS flips this entirely.

---

## What is SBI LifeOS?

SBI LifeOS is an agentic AI system that transforms how people interact with their finances. A user states a life goal in plain language. Behind the scenes, a multi-agent AI pipeline decomposes that goal into a personalized financial roadmap, continuously adapts it as life circumstances change, and surfaces the right SBI products at exactly the right moment — without the user ever having to think about banking products at all.

---

## How It Works

**User inputs a life goal** → The agent pipeline activates → A personalized roadmap is generated → The Parallel Future Simulation Engine compares alternate paths → SBI products are recommended contextually → The system adapts as the user's situation evolves.

### Agent Architecture

| Agent | Role |
|---|---|
| Planner Agent | Decomposes the goal into time-bound milestones |
| Finance Agent | Builds an optimized savings and investment strategy with concrete figures |
| Risk Agent | Identifies financial vulnerabilities — insurance gaps, income shortfalls, forex exposure |
| Opportunity Agent | Surfaces relevant government schemes, MSME grants, and SBI offers |
| Banking Agent | Maps specific SBI products to each milestone on the roadmap |

### Parallel Future Simulation Engine

LifeOS doesn't generate one plan. It simulates multiple financial futures in parallel — for example, a Startup route vs. an MBA vs. a Corporate career — and lets the user compare projected outcomes, risk levels, and recommended products side by side before committing to a path.

### Adaptation Loop

LangGraph manages state across all agents. When behavioral triggers occur — a drop in savings consistency, a salary change, a new life event — the relevant agents re-invoke and the roadmap updates in real time without the user re-entering their goals.

---

## Process Flow

1. **Input:** User inputs their life goal.
2. **Consent:** Profile collection (DPDP-compliant).
3. **Planning:** Planner Agent decomposes the goal into milestones.
4. **Agent Execution:** The following agents run in parallel against the user profile and goal context:
   * Finance Agent
   * Risk Agent
   * Opportunity Agent
   * Banking Agent
5. **Output:** Roadmap assembled and returned to the user.
6. **Simulation:** Parallel Future Simulation Engine generates 3 alternate paths with projected outcomes.
7. **Dashboard:** User views a unified dashboard combining the timeline, agent insights, and simulations.
8. **Adaptation:** Adaptation loop triggered by behavioral or financial changes over time.

---

## Tech Stack

**Frontend**
- Next.js (React) — fast, responsive web application
- Tailwind CSS — modern, scalable UI design

**Backend**
- FastAPI (Python) — high-performance API layer and agent orchestration

**AI & Agent Framework**
- Claude API (Anthropic) — core LLM for reasoning, planning, and personalized recommendations
- LangGraph — multi-agent workflow orchestration, state management, and inter-agent communication

**Database & State**
- PostgreSQL — persistent storage for user profiles, goals, milestones, and roadmap data
- Redis — session management, caching, and agent memory across interactions

**Simulation Engine**
- Rule-based financial modeling — deterministic projections and scenario analysis
- LLM-powered outcome narration — translates financial projections into plain-language summaries

**Compliance & Infrastructure**
- Consent-first governance layer — DPDP-compliant data handling with full audit logging
- Explainable AI recommendations — every suggestion surfaces its reasoning to the user
- Dockerized microservices — cloud-native deployment, designed for integration with SBI's YONO ecosystem

---

## Project Structure

## Project Structure

```text
sbi-lifeos/
├── frontend/                     # Next.js application
│   └── app/
│       ├── page.tsx              # Screen 1: Goal Input
│       ├── dashboard/page.tsx    # Screen 2: Agent Dashboard
│       ├── roadmap/page.tsx      # Screen 3: Roadmap Timeline
│       └── simulation/page.tsx   # Screen 4: Parallel Future Simulation
├── backend/                      # FastAPI application
│   ├── main.py                   # API routes
│   ├── agents.py                 # Agent pipeline + Claude API integration
│   ├── simulation.py             # Parallel Future Simulation Engine
│   └── requirements.txt
├── agents/                       # Individual agent modules (in progress)
│   ├── planner_agent.py
│   ├── finance_agent.py
│   ├── risk_agent.py
│   ├── opportunity_agent.py
│   └── banking_agent.py
└── docs/
    └── architecture.md           # Detailed architecture notes
```



---

## Running Locally

### Prerequisites
- Node.js 18+
- Python 3.10+
- An Anthropic API key from console.anthropic.com

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create a `.env` file in the `backend/` folder:
ANTHROPIC_API_KEY=your_key_here

Then run:

```bash
uvicorn main:app --reload --port 8000
```

API available at `http://localhost:8000`. Interactive docs at `http://localhost:8000/docs`.

---

## Current Status

| Component | Status |
|---|---|
| Frontend prototype (4 screens) | ✅ Complete |
| Goal input → agent dashboard flow | ✅ Complete |
| Roadmap timeline screen | ✅ Complete |
| Parallel Future Simulation screen | ✅ Complete |
| FastAPI backend structure | ✅ Complete |
| Claude API agent integration | 🔧 In progress |
| Frontend ↔ backend wiring | 🔧 In progress |
| PostgreSQL persistence | 📋 Planned |
| Redis session management | 📋 Planned |
| LangGraph multi-agent orchestration | 📋 Planned |
| DPDP consent management layer | 📋 Planned |
| Docker deployment config | 📋 Planned |

---

## Business Value for SBI

- **Higher engagement** — users return to track goal progress, not just transact
- **Organic cross-selling** — products are recommended at the moment of genuine need
- **Younger demographic acquisition** — goal-first UX resonates with 18–30 digitally native users
- **Long-term retention** — LifeOS becomes a lifelong companion, not a utility to switch away from
- **Behavioral data** — goal completion patterns create rich, labeled data for future personalization

---

## Regulatory Readiness

- Consent-based data collection aligned with DPDP Act
- Human-in-the-loop oversight for all AI recommendations
- Explainable AI — every recommendation surfaces its reasoning
- Full audit logging for compliance review

---

## Submitted To

BI Hackathon @ GFF 2026 — Digital Adoption Track  
Theme: Agentic AI & Emerging Tech  
Category: Digital Engagement


