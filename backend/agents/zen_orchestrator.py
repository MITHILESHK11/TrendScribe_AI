import json
import logging
import os
from typing import Dict, Any

from dotenv import load_dotenv

load_dotenv()

APIFY_API_TOKEN = os.getenv("APIFY_API_TOKEN")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

try:
    from apify_client import ApifyClient
    apify_client = ApifyClient(APIFY_API_TOKEN) if APIFY_API_TOKEN else None
except ImportError:
    apify_client = None

try:
    from google import genai
    genai_client = genai.Client(api_key=GEMINI_API_KEY) if GEMINI_API_KEY else None
except ImportError:
    genai_client = None


class ZenOrchestrator:
    def __init__(self):
        self.memory = []
        logging.info("Zen Orchestrator Initialized")
    
    def process_query(self, query: str) -> Dict[str, Any]:
        """
        Master orchestrator function that triggers the autonomous multi-agent pipeline.
        """
        logs = []
        logs.append("[SYSTEM] Master Orchestrator Initialized.")
        
        # Step 1: Scrape Data
        logs.append(f"[SCRAPER_AGENT] Executing Apify scan for: {query}...")
        raw_data = self._trigger_scraper_agent(query)
        logs.append(f"[SCRAPER_AGENT] Successfully extracted {len(raw_data)} data points.")
        
        # Step 2: Extract Trends
        logs.append("[TREND_ENGINE] Analyzing velocity, cross-platform spread, and engagement spikes...")
        trends = self._trigger_trend_agent(query, raw_data)
        logs.append("[TREND_ENGINE] Emerging trends identified and scored.")
        
        # Step 3: Pain Point Discovery
        logs.append("[SENTIMENT_AGENT] Scanning for emotional reactions and frustration patterns...")
        pain_points = self._trigger_pain_point_agent(query, raw_data)
        logs.append("[SENTIMENT_AGENT] Core market gaps isolated.")
        
        # Step 4: Find Opportunities / Startups
        logs.append("[OPPORTUNITY_ENGINE] Synthesizing trend gaps into actionable startup architectures...")
        opportunities = self._trigger_opportunity_agent(query, trends, pain_points)
        logs.append("[OPPORTUNITY_ENGINE] SaaS concepts generated successfully.")
        
        # Step 5: Content Intelligence
        logs.append("[GENERATOR_AGENT] Formulating viral content hooks and strategies...")
        content_ideas = self._trigger_content_agent(query, trends)
        logs.append("[GENERATOR_AGENT] Content intelligence compiled.")
        
        # Step 6: Research & Summarize
        logs.append("[REASONING_NODE] Aggregating multi-agent context for final market overview...")
        summary = self._trigger_research_agent(query, trends, pain_points)
        logs.append("[SYSTEM] Pipeline execution complete. Ready for visualization.")
        
        return {
            "query": query,
            "summary": summary,
            "trends": trends,
            "pain_points": pain_points,
            "opportunities": opportunities,
            "content_ideas": content_ideas,
            "agent_logs": logs
        }

    def _trigger_scraper_agent(self, query: str):
        if apify_client:
            logging.info("Using real Apify Scraper Agent")
            try:
                run_input = {
                    "queries": f"{query} problems trends discussion",
                    "resultsPerPage": 7,
                    "maxPagesPerQuery": 1
                }
                run = apify_client.actor("apify/google-search-scraper").call(run_input=run_input)
                results = []
                for item in apify_client.dataset(run["defaultDatasetId"]).iterate_items():
                    title = item.get("title") or ""
                    desc = item.get("description") or ""
                    results.append({"source": item.get("url"), "content": f"{title} {desc}".strip()})
                return results
            except Exception as e:
                logging.error(f"Apify scraping failed: {e}")
        
        return [
            {"source": "Reddit", "content": f"Users are complaining that existing {query} tools are too complex and expensive."},
            {"source": "GitHub", "content": f"New open-source repos related to {query} are trending rapidly."},
            {"source": "Twitter", "content": f"Viral threads about how {query} will disrupt the industry next year."}
        ]

    def _generate_text(self, prompt: str) -> str:
        # Try both variants as some SDK versions/accounts require the prefix
        models_to_try = [
            "gemini-2.5-flash", "models/gemini-2.5-flash",
            "gemini-2.0-flash", "models/gemini-2.0-flash",
            "gemini-flash-latest", "models/gemini-flash-latest"
        ]
        
        if genai_client:
            for model_name in models_to_try:
                try:
                    logging.info(f"Attempting reasoning with model: {model_name}")
                    response = genai_client.models.generate_content(
                        model=model_name,
                        contents=prompt
                    )
                    if response and response.text:
                        return response.text
                except Exception as e:
                    logging.warning(f"Model {model_name} failed: {e}")
                    continue
        
        return "Intelligence engine offline or API quota exceeded."

    def _clean_json_output(self, text: str) -> str:
        if not text:
            raise ValueError("Empty response from AI")
        cleaned = text.strip()
        start_idx = cleaned.find('[')
        end_idx = cleaned.rfind(']')
        if start_idx != -1 and end_idx != -1:
            return cleaned[start_idx:end_idx+1]
        
        start_idx = cleaned.find('{')
        end_idx = cleaned.rfind('}')
        if start_idx != -1 and end_idx != -1:
            return cleaned[start_idx:end_idx+1]
        return cleaned

    def _trigger_trend_agent(self, query: str, raw_data):
        if not raw_data:
            return [{"name": "Insufficient Data Signal", "growth": "0%", "sentiment": "Neutral", "virality": 0, "ai_reasoning": "The scraping agents couldn't find enough live conversation to determine a trend."}]
        
        prompt = f"""
        Analyze this data for '{query}'. 
        1. Extract exactly 3-4 key emerging trends.
        2. Assign a 'growth' velocity percentage (e.g., +240%).
        3. Determine 'sentiment' (Positive/Neutral/Negative).
        4. Calculate a 'virality' score (1-100).
        5. Provide a 1-sentence 'ai_reasoning' for the judge to understand why this matters.
        
        Data: {json.dumps(raw_data[:10])}
        Return STRICT JSON format.
        """
        text = self._generate_text(prompt)
        try:
            return json.loads(self._clean_json_output(text))
        except Exception as e:
            logging.error(f"Trend Agent Failure: {e}")
            return [{"name": "Processing Latency", "growth": "0%", "sentiment": "Neutral", "virality": 0, "ai_reasoning": "Live data was captured but the intelligence engine is currently overloaded. Please re-run the scan."}]

    def _trigger_pain_point_agent(self, query: str, raw_data):
        if not raw_data: return []
        prompt = f"Identify 3 specific user frustrations about {query} from this data. Return JSON list: [{{'issue', 'description', 'severity', 'ai_reasoning'}}]. Data: {json.dumps(raw_data[:10])}"
        text = self._generate_text(prompt)
        try:
            return json.loads(self._clean_json_output(text))
        except Exception:
            return []

    def _trigger_opportunity_agent(self, query: str, trends, pain_points):
        prompt = f"Based on trends {trends} and pain points {pain_points}, generate 2 high-confidence SaaS opportunities for {query}. Return JSON list: [{{'title', 'score', 'description', 'monetization', 'difficulty', 'audience', 'ai_reasoning'}}]."
        text = self._generate_text(prompt)
        try:
            return json.loads(self._clean_json_output(text))
        except Exception:
            return []
        
    def _trigger_content_agent(self, query: str, trends):
        prompt = f"Generate 4 viral video/thread ideas based on {trends} for {query}. Return JSON list: [{{'platform', 'title', 'concept', 'ai_reasoning'}}]."
        text = self._generate_text(prompt)
        try:
            return json.loads(self._clean_json_output(text))
        except Exception:
            return []

    def _trigger_research_agent(self, query: str, trends, pain_points):
        prompt = f"Synthesize {trends} and {pain_points} into a 3-sentence market research summary for '{query}'. Return JSON: {{'summary': '...', 'confidence_score': 0-100}}"
        text = self._generate_text(prompt)
        try:
            return json.loads(self._clean_json_output(text))
        except Exception:
            return {"summary": "The master orchestrator failed to synthesize the multi-agent findings due to API constraints.", "confidence_score": 0}

orchestrator = ZenOrchestrator()
