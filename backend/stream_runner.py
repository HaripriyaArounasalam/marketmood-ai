import threading
import logging
import time
from backend.ingestion.twitter import twitter_ingestor
from backend.ingestion.news import news_ingestor

logger = logging.getLogger(__name__)

class StreamRunner:
    """Manages the lifecycle of live data ingestion services."""
    
    def __init__(self):
        self.twitter_thread = None
        self.news_thread = None

    def start_all(self):
        """Starts both Twitter and News ingestion in background threads."""
        logger.info("Starting Execution Layer: Stream Runner...")
        
        # Start Twitter streaming
        self.twitter_thread = threading.Thread(
            target=twitter_ingestor.start_streaming, 
            daemon=True,
            name="TwitterStreamThread"
        )
        self.twitter_thread.start()
        logger.info("Twitter Stream Runner started.")

        # Start News fetching
        self.news_thread = threading.Thread(
            target=news_ingestor.run_periodically, 
            kwargs={"interval": 300}, # 5 minutes
            daemon=True,
            name="NewsFetchThread"
        )
        self.news_thread.start()
        logger.info("News Fetch Runner started (Interval: 5m).")

runner = StreamRunner()
