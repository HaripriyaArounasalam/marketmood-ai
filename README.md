# Real-Time NLP Sentiment Analysis System

A full-stack system for real-time sentiment analysis of stock-related tweets and news.

## Architecture
- **Backend**: Flask + Tweepy + NewsAPI + VADER
- **Frontend**: Flutter (Web & Mobile)

## Setup

### Backend
1. `cd backend`
2. `python -m venv venv`
3. `venv\Scripts\activate`
4. `pip install -r requirements.txt`
5. Create a `.env` file with your API keys:
   ```
   TWITTER_BEARER_TOKEN=your_token
   NEWS_API_KEY=your_key
   ```
6. `python app.py`

### Frontend
1. `cd frontend_flutter`
2. `flutter pub get`
3. `flutter run -d chrome` (for web)
