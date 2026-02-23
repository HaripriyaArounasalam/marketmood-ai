import os
import tweepy
import threading
import time
from dotenv import load_dotenv
from backend.services.store import store
from backend.nlp.engine import SentimentEngine

load_dotenv()

class TwitterIngestor(tweepy.StreamingClient):
    def __init__(self, bearer_token=None):
        token = bearer_token or os.getenv("TWITTER_BEARER_TOKEN")
        super().__init__(token if token else "MOCK_TOKEN")
        self.engine = SentimentEngine()
        self.stocks = ["AAPL", "TSLA", "MSFT", "NVDA", "META", "GOOG", "AMZN"]
        self.mock_mode = not token

    def on_tweet(self, tweet):
        if tweet.data:
            text = tweet.data['text']
            result = self.engine.get_sentiment(text)
            store.add_record(result, "twitter")

    def start_streaming(self):
        if self.mock_mode:
            print("TWITTER_BEARER_TOKEN not found. Running in mock mode.")
            self._mock_stream()
            return

        # Add rules for tracking stickers
        for stock in self.stocks:
            self.add_rules(tweepy.StreamRule(stock))
        
        self.filter()

    def _mock_stream(self):
        import random
        mock_tweets = [
            "Just bought some $AAPL! Feeling bullish on the new product line.",
            "Tesla stock $TSLA is on fire today! Best EV company.",
            "Why is $MSFT dropping? Any news?",
            "AI is the future, and $NVDA is leading the pack.",
            "Meta $META metaverse strategy finally paying off.",
            "Google $GOOG AI search results are getting much better.",
            "Amazon $AMZN earnings report next week, what are your predictions?"
        ]
        
        while True:
            text = random.choice(mock_tweets)
            result = self.engine.get_sentiment(text)
            store.add_record(result, "twitter")
            time.sleep(random.randint(5, 15))

twitter_ingestor = TwitterIngestor()
