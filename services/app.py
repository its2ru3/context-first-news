import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import psycopg2
import redis

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database connection
def get_db():
    conn = psycopg2.connect(os.getenv('DATABASE_URL'))
    return conn

# Redis connection
redis_client = redis.from_url(os.getenv('REDIS_URL', 'redis://localhost:6379'))

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy'})

@app.route('/api/analyze-story', methods=['POST'])
def analyze_story():
    """Analyze story for context extraction"""
    return jsonify({'message': 'Story analysis endpoint'})

@app.route('/api/extract-context', methods=['POST'])
def extract_context():
    """Extract historical context and timeline"""
    return jsonify({'message': 'Context extraction endpoint'})

@app.route('/api/summarize', methods=['POST'])
def summarize():
    """Generate story summary"""
    return jsonify({'message': 'Story summarization endpoint'})

if __name__ == '__main__':
    print('✓ Python services running at http://localhost:5000')
    app.run(debug=True, host='0.0.0.0', port=5000)
