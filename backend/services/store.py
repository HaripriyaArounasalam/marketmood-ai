from datetime import datetime
from backend import database

class SentimentStore:
    """Bridges the app logic with the SQLite database."""
    
    def add_record(self, result, source):
        record = {
            **result,
            "source": source,
            "timestamp": datetime.utcnow().isoformat()
        }
        database.insert_sentiment(record)
    
    def get_latest(self, count=20):
        return database.get_latest(limit=count)
    
    def get_stats(self):
        return database.get_sentiment_counts()

    def get_top_stocks(self):
        return database.get_top_stocks()

store = SentimentStore()
