from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from backend.nlp.preprocessing import TextPreprocessor
from backend.nlp.stock_extractor import StockExtractor

class SentimentEngine:
    def __init__(self):
        self.analyzer = SentimentIntensityAnalyzer()
        self.preprocessor = TextPreprocessor()
        self.extractor = StockExtractor()
    
    def get_sentiment(self, text):
        """Orchestrates preprocessing, sentiment analysis, and stock detection."""
        # 1. Preprocess
        raw_clean = self.preprocessor.clean_text(text)
        cleaned_text = self.preprocessor.tokenize_and_remove_stopwords(raw_clean)
        
        # 2. Extract Stocks
        stocks_detected = self.extractor.extract_tickers(text)
        
        # 3. Analyze Sentiment
        scores = self.analyzer.polarity_scores(cleaned_text)
        compound = scores['compound']
        
        if compound > 0.05:
            sentiment = "Positive"
        elif compound < -0.05:
            sentiment = "Negative"
        else:
            sentiment = "Neutral"
            
        return {
            "text": text,
            "cleaned_text": cleaned_text,
            "sentiment": sentiment,
            "score": round(compound, 2),
            "stocks_detected": stocks_detected
        }
