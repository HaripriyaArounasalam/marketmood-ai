import re

class StockExtractor:
    def __init__(self):
        # Specific tickers to track
        self.tickers = ["AAPL", "TSLA", "MSFT", "NVDA", "META", "GOOG", "AMZN"]

    def extract_tickers(self, text):
        """detects and returns unique tickers found in the given text."""
        if not text:
            return []
        
        text_upper = text.upper()
        detected = []
        
        for ticker in self.tickers:
            # Use word boundaries to avoid partial matches (e.g., 'META' in 'METADATA')
            if re.search(rf'\b{ticker}\b', text_upper):
                detected.append(ticker)
        
        return list(set(detected))
