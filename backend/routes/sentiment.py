from flask import Blueprint, jsonify, request
from backend.services.store import store
from backend.nlp.engine import SentimentEngine

sentiment_bp = Blueprint('sentiment', __name__)
engine = SentimentEngine()

@sentiment_bp.route('/latest', methods=['GET'])
def get_latest():
    return jsonify(store.get_latest())

@sentiment_bp.route('/trend', methods=['GET'])
def get_trend():
    return jsonify(store.get_stats())

@sentiment_bp.route('/stocks/top', methods=['GET'])
def get_top_stocks():
    return jsonify(store.get_top_stocks())

@sentiment_bp.route('/analyze', methods=['POST'])
def analyze_text():
    data = request.json
    if not data or 'text' not in data:
        return jsonify({"error": "No text provided"}), 400
    
    result = engine.get_sentiment(data['text'])
    return jsonify(result)
