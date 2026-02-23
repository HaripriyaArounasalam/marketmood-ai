import sqlite3
import json
import os
import logging

DB_PATH = os.path.join(os.path.dirname(__file__), "database.db")
logger = logging.getLogger(__name__)

def get_connection():
    """Returns a sqlite3 connection object."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # Access columns by name
    return conn

def init_db():
    """Initializes the sentiments table if it doesn't exist."""
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS sentiments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                text TEXT,
                cleaned_text TEXT,
                source TEXT,
                stocks_detected TEXT,
                sentiment TEXT,
                score REAL,
                timestamp TEXT
            )
        ''')
        conn.commit()
        conn.close()
        logger.info("Database initialized successfully.")
    except Exception as e:
        logger.error(f"Error initializing database: {e}")

def insert_sentiment(data):
    """Inserts a new sentiment record into the database."""
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO sentiments (text, cleaned_text, source, stocks_detected, sentiment, score, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (
            data['text'],
            data['cleaned_text'],
            data['source'],
            json.dumps(data['stocks_detected']),
            data['sentiment'],
            data['score'],
            data['timestamp']
        ))
        conn.commit()
        conn.close()
    except Exception as e:
        logger.error(f"Error inserting sentiment: {e}")

def get_latest(limit=20):
    """Fetches the latest sentiment records."""
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM sentiments ORDER BY id DESC LIMIT ?', (limit,))
        rows = cursor.fetchall()
        conn.close()
        
        results = []
        for row in rows:
            record = dict(row)
            record['stocks_detected'] = json.loads(record['stocks_detected'])
            results.append(record)
        return results
    except Exception as e:
        logger.error(f"Error fetching latest sentiments: {e}")
        return []

def get_sentiment_counts():
    """Returns counts for each sentiment category."""
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT sentiment, COUNT(*) as count FROM sentiments GROUP BY sentiment')
        rows = cursor.fetchall()
        conn.close()
        
        counts = {"Positive": 0, "Negative": 0, "Neutral": 0}
        for row in rows:
            counts[row['sentiment']] = row['count']
        return counts
    except Exception as e:
        logger.error(f"Error fetching sentiment counts: {e}")
        return {"Positive": 0, "Negative": 0, "Neutral": 0}

def get_top_stocks():
    """Returns top stocks by average sentiment score."""
    try:
        conn = get_connection()
        cursor = conn.cursor()
        # This is a bit complex since stocks_detected is a JSON string
        cursor.execute('SELECT stocks_detected, score FROM sentiments')
        rows = cursor.fetchall()
        conn.close()

        stock_map = {}
        for row in rows:
            stocks = json.loads(row['stocks_detected'])
            score = row['score']
            for stock in stocks:
                if stock not in stock_map:
                    stock_map[stock] = []
                stock_map[stock].append(score)
        
        results = []
        for stock, scores in stock_map.items():
            avg_score = sum(scores) / len(scores)
            results.append({"stock": stock, "avg_score": round(avg_score, 2)})
            
        return sorted(results, key=lambda x: x['avg_score'], reverse=True)
    except Exception as e:
        logger.error(f"Error fetching top stocks: {e}")
        return []
