import json
import logging
from openai import AsyncOpenAI
from app.config import settings

logger = logging.getLogger(__name__)


class AIService:

    def __init__(self):
        self.client = AsyncOpenAI(
            api_key=settings.OPENAI_API_KEY,
            base_url=settings.OPENAI_BASE_URL,
        )
        self.model = settings.OPENAI_MODEL

    async def process_email(self, subject: str, body: str, sender: str) -> dict:
        import asyncio
        classification, summary = await asyncio.gather(
            self._classify(subject, body),
            self._summarize(subject, body),
        )
        priority = await self._score_priority(subject, body, classification)
        draft = await self._draft_reply(subject, body, classification)

        return {
            "category": classification.get("category", "other"),
            "sentiment": classification.get("sentiment", "neutral"),
            "summary": summary,
            "priority_score": priority,
            "draft_reply": draft,
        }

    async def _classify(self, subject: str, body: str) -> dict:
        prompt = f"""Classify this email. Respond ONLY with valid JSON, no markdown, no explanation.

Subject: {subject}
Body: {body[:1000]}

Return exactly this structure:
{{
  "category": "support|sales|personal|spam|newsletter|urgent|other",
  "sentiment": "positive|neutral|negative"
}}"""

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.1,
                max_tokens=60,
            )
            raw = response.choices[0].message.content.strip()
            # Remove markdown code blocks if model adds them
            raw = raw.replace("```json", "").replace("```", "").strip()
            return json.loads(raw)
        except Exception as e:
            logger.error(f"Classification failed: {e}")
            return {"category": "other", "sentiment": "neutral"}

    async def _summarize(self, subject: str, body: str) -> str:
        prompt = f"""Summarize this email in 1-2 sentences. Be direct and concise.

Subject: {subject}
Body: {body[:2000]}"""

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3,
                max_tokens=100,
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            logger.error(f"Summarization failed: {e}")
            return "Summary unavailable."

    async def _score_priority(self, subject: str, body: str, classification: dict) -> float:
        prompt = f"""Rate the urgency of this email from 0.0 to 1.0.

1.0 = legal/financial emergency, angry customer, server down
0.7 = important, needs response today
0.4 = respond within a few days
0.1 = newsletter, FYI, no action needed

Category: {classification.get("category")}
Sentiment: {classification.get("sentiment")}
Subject: {subject}
Body: {body[:500]}

Respond with ONLY a decimal number. Example: 0.7"""

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.1,
                max_tokens=10,
            )
            score = float(response.choices[0].message.content.strip())
            return max(0.0, min(1.0, score))
        except Exception as e:
            logger.error(f"Priority scoring failed: {e}")
            return 0.5

    async def _draft_reply(self, subject: str, body: str, classification: dict) -> str:
        tone_map = {
            "support": "professional and empathetic",
            "sales": "friendly but not pushy",
            "personal": "warm and conversational",
            "urgent": "prompt, clear and reassuring",
            "other": "professional and helpful",
        }
        category = classification.get("category", "other")
        tone = tone_map.get(category, "professional and helpful")

        prompt = f"""Write a reply to this email. Tone: {tone}.
Keep it 3-4 sentences max. Use [YOUR NAME] as a placeholder signature.
Write only the reply body — no subject line, no Re: prefix.

Original email:
Subject: {subject}
{body[:1500]}"""

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=200,
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            logger.error(f"Draft reply failed: {e}")
            return "Draft unavailable."


ai_service = AIService()