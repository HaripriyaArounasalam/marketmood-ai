import os
import requests
import time
import threading
from dotenv import load_dotenv
from backend.services.store import store
from backend.nlp.engine import SentimentEngine

load_dotenv()

class NewsIngestor:
    def __init__(self):
        self.api_key = os.getenv("NEWS_API_KEY")
        self.engine = SentimentEngine()
        self.stocks = ["AAPL", "TSLA", "MSFT", "NVDA", "META", "GOOG", "AMZN"]
        self.running = False

    def fetch_news(self):
        if not self.api_key:
            print("NEWS_API_KEY not found. Running in mock mode.")
            self._mock_fetch()
            return

        query = " OR ".join(self.stocks)
        url = f"https://newsapi.org/v2/everything?q={query}&language=en&sortBy=publishedAt&apiKey={self.api_key}"
        
        try:
            response = requests.get(url)
            data = response.json()
            if data["status"] == "ok":
                articles = data.get("articles", [])
                for article in articles[:5]: # Take top 5 latest
                    text = f"{article['title']} {article['description']}"
                    result = self.engine.get_sentiment(text)
                    store.add_record(result, "news")
        except Exception as e:
            print(f"Error fetching news: {e}")

    def _mock_fetch(self):
        import random
        mock_texts = [
            "Apple (AAPL) announces new iPhone with advanced AI features.",
            "Tesla (TSLA) stock surges as delivery numbers beat expectations.",
            "Microsoft (MSFT) integrates ChatGPT into more enterprise products.",
            "NVIDIA (NVDA) dominates the GPU market for AI training.",
            "Meta (META) launches new VR headset to compete with Apple.",
            "Google (GOOG) improves search with generative AI updates.",
            "Amazon (AMZN) cloud revenue growth accelerates."
        ]
        text = random.choice(mock_texts)
        result = self.engine.get_sentiment(text)
        store.add_record(result, "news")

    def run_periodically(self, interval=300): # 5 minutes
        self.running = True
        while self.running:
            self.fetch_news()
            time.sleep(interval)

news_ingestor = NewsIngestor()
