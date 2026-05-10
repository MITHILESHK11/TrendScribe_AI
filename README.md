# TrendScribe AI

**Autonomous Internet Intelligence Workspace**

TrendScribe AI is a next-generation autonomous AI intelligence platform that continuously scans the internet, detects emerging trends, analyzes public sentiment, identifies market opportunities, extracts knowledge, and generates startup, research, and creator insights using coordinated AI agents.

The platform functions as a futuristic AI SaaS workspace that transforms raw internet discussions into structured intelligence, actionable opportunities, and creative outputs.

## 🚀 Core Problem Statement
Modern internet trends emerge and disappear extremely quickly. Creators, developers, founders, and researchers struggle to monitor discussions, identify real emerging opportunities, analyze sentiment, and discover unmet user pain points.

TrendScribe AI solves this by creating an autonomous AI intelligence network that continuously converts live internet activity into actionable insights.

## 🧠 Main Product Vision
The product feels like a real startup platform, a premium SaaS application, an AI operating system, and an autonomous internet research engine. 

UI aesthetic heavily inspired by premium AI platforms like Perplexity Labs, Manus AI, Linear, and Notion AI (minimal futuristic, clean dark UI, elegant glassmorphism, soft glow accents, premium typography).

## 🛠 System Flow
User enters a topic (e.g., “AI coding agents”). The platform autonomously:
1. Launches scraper agents across multiple platforms
2. Cleans and structures data
3. Detects emerging keywords & measures growth velocity
4. Analyzes sentiment & finds recurring pain points
5. Identifies opportunity gaps & generates startup ideas
6. Generates content strategies & market intelligence reports
7. Predicts future growth potential & visualizes findings live

## 🤖 Core AI Agents
1. **Master Orchestrator Agent**: Controls workflows and tracks progress.
2. **Scraper Agent**: Launches Apify actors to scrape live internet data.
3. **Trend Detection Agent**: Detects growing topics and calculates velocity.
4. **Sentiment Analysis Agent**: Measures public sentiment and emotional reactions.
5. **Opportunity Discovery Agent**: Converts trends into business opportunities.
6. **Startup Generator Agent**: Suggests SaaS concepts and business models.
7. **Creator Intelligence Agent**: Generates viral content and social media strategies.
8. **Market Research Agent**: Competitor analysis and SWOT analysis.
9. **Forecasting Agent**: Predicts future growth and trend longevity.
10. **Visualization Agent**: Builds live charts, heatmaps, and trend constellations.

## ✨ Main Workspace Features
- **Workspace**: Main AI intelligence command center.
- **Trend Explorer**: Interactive trend grids, constellation maps, and timelines.
- **Opportunity Lab**: Startup idea generator with competitive scoring and "BUILD THIS" functionality.
- **Creator Studio**: Video idea, script, and social post generation.
- **Research Center**: AI-powered deep research workspace with reasoning chains.
- **Knowledge Vault**: Persistent extracted knowledge storage and vector search.
- **Autonomous Monitoring**: Persistent AI monitoring system with daily summaries.
- **AI Agent Console**: Live agent network visualization and execution logs.
- **Reports & Exports**: Generate investor reports, startup briefs, and PDFs.

## 🏗 Tech Stack
- **Frontend**: Next.js, Tailwind CSS, Framer Motion, React Flow, Three.js
- **Backend**: Python, FastAPI
- **AI Integration**: MCP (Multi-LLM Integration layer for Gemini, GPT-4, Claude)
- **Scraping**: Apify
- **Orchestration**: Zynd AI (Agent orchestration and workflow management)
- **Database**: Supabase PostgreSQL, ChromaDB
- **Development Tool**: GitHub Copilot

## 🏃‍♂️ How to Run

### 1. Configure API Keys
Navigate to the `backend` directory and create your `.env` file from the template:
```bash
cd backend
copy .env.template .env
```
Open `.env` and paste your actual `APIFY_API_TOKEN` and `GEMINI_API_KEY`.

### 2. Start the Backend (FastAPI + AI Agents)
Open a terminal and run:
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```
The API will be available at `http://localhost:8000`.

### 3. Start the Frontend (Next.js Workspace)
Open a *new* terminal and run:
```bash
cd frontend
npm install
npm run dev
```
The Workspace will be available at `http://localhost:3000`.

## 🤝 Built For
**Srijan 2026 Hackathon** - Redefining what AI agents can build for the internet ecosystem.
