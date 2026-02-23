from flask import Blueprint, jsonify, request
from backend.services.price_service import price_service
from backend.services.genai_service import genai_service
from backend.services.store import store
import logging

analytics_bp = Blueprint('analytics', __name__)
logger = logging.getLogger(__name__)

@analytics_bp.route('/predict/<ticker>', methods=['GET'])
def get_prediction(ticker):
    try:
        # Get latest sentiment for this stock if possible
        # For simplicity, we'll just get the average score from our database if it exists
        sentiments = store.get_latest(limit=100)
        stock_sentiments = [s['score'] for s in sentiments if ticker.upper() in s['stocks_detected']]
        
        avg_sentiment = sum(stock_sentiments) / len(stock_sentiments) if stock_sentiments else 0
        
        # Get historical data
        history = price_service.get_historical_data(ticker)
        
        # Get prediction
        prediction = price_service.predict_trend(ticker, sentiment_score=avg_sentiment)
        
        # Get AI Insight
        sentiment_context = f"Average sentiment score: {avg_sentiment:.2f} based on {len(stock_sentiments)} recent mentions."
        ai_insight = genai_service.generate_stock_insight(ticker, prediction, sentiment_context)
        
        return jsonify({
            "ticker": ticker,
            "history": history[-30:], # Last 30 days
            "prediction": prediction,
            "ai_insight": ai_insight
        }), 200
    except Exception as e:
        logger.error(f"Error in prediction route for {ticker}: {e}")
        return jsonify({"error": str(e)}), 500

@analytics_bp.route('/generate-summary', methods=['GET'])
def get_market_summary():
    try:
        latest_sentiments = store.get_latest(limit=20)
        summary = genai_service.generate_market_summary(latest_sentiments)
        return jsonify({"summary": summary}), 200
    except Exception as e:
        logger.error(f"Error generating market summary: {e}")
        return jsonify({"error": str(e)}), 500
