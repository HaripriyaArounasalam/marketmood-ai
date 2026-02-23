from flask import Flask
from flask_cors import CORS
from backend.routes.sentiment import sentiment_bp
from backend import database
from backend.stream_runner import runner
import os
import logging

# Configure Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] %(message)s',
    handlers=[
        logging.StreamHandler(),
        logging.FileHandler("backend.log")
    ]
)
logger = logging.getLogger(__name__)

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Initialize Database
    database.init_db()
    
    # Register blueprints
    app.register_blueprint(sentiment_bp, url_prefix='/api/sentiment')
    
    @app.route('/health', methods=['GET'])
    def health_check():
        return {"status": "healthy"}, 200

    # Start Execution Layer (Background Ingestion)
    runner.start_all()

    return app

if __name__ == '__main__':
    app = create_app()
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True, use_reloader=False)
