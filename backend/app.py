from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import requests

app = Flask(__name__)
CORS(app)

SUSPICIOUS_KEYWORDS = ['fake', 'hoax', 'rumor', 'clickbait', 'conspiracy', 'unverified', 'alleged', 'claims', 'supposedly']
TRUSTED_DOMAINS = ['bbc.com', 'reuters.com', 'apnews.com', 'nytimes.com', 'theguardian.com', 'washingtonpost.com', 'bbc.co.uk']
NEWSAPI_KEY = 'YOUR_NEWSAPI_KEY'

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok', 'timestamp': datetime.utcnow().isoformat()})

@app.route('/verify', methods=['POST'])
def verify():
    payload = request.json or {}
    content = payload.get('content', '')
    url = payload.get('url', '')
    file_name = payload.get('file_name', '')
    score = 50

    if content:
        text = content.lower()
        word_count = len(text.split())
        
        for keyword in SUSPICIOUS_KEYWORDS:
            if keyword in text:
                score -= 8
        
        credible_keywords = ['confirmed', 'official', 'verified', 'statement', 'report', 'announced']
        for keyword in credible_keywords:
            if keyword in text:
                score += 6
        
        if word_count < 50:
            score -= 10
        elif word_count > 300:
            score += 5

    if url:
        source = url.lower()
        if any(domain in source for domain in TRUSTED_DOMAINS):
            score += 25
        if any(keyword in source for keyword in SUSPICIOUS_KEYWORDS):
            score -= 20
        if 'http' in source and '.' in source:
            score += 5

    if file_name:
        file_lower = file_name.lower()
        if 'meme' in file_lower or 'deepfake' in file_lower or 'fake' in file_lower:
            score -= 20
        elif 'screenshot' in file_lower or 'evidence' in file_lower:
            score += 10
        else:
            score += 3

    score = max(0, min(100, score))
    result = 'true' if score >= 60 else 'fake'
    
    return jsonify({
        'timestamp': datetime.utcnow().isoformat(),
        'authenticityScore': score,
        'credibility': int(score * 0.95),
        'status': result,
        'message': 'Verification complete. Result: {} news detected with {}% confidence.'.format(result.upper(), int(score * 0.95))
    })

@app.route('/search-news', methods=['POST'])
def search_news():
    if NEWSAPI_KEY == 'YOUR_NEWSAPI_KEY':
        return jsonify({'error': 'NewsAPI key not configured', 'articles': []}), 400
    
    payload = request.json or {}
    query = payload.get('query', '')
    
    if not query:
        return jsonify({'error': 'Query required', 'articles': []}), 400
    
    try:
        url = f"https://newsapi.org/v2/everything?q={query}&sortBy=relevancy&language=en&apiKey={NEWSAPI_KEY}"
        response = requests.get(url, timeout=10)
        data = response.json()
        articles = data.get('articles', [])[:10]
        
        return jsonify({
            'articles': [
                {
                    'title': article.get('title'),
                    'source': article.get('source', {}).get('name'),
                    'url': article.get('url'),
                    'published': article.get('publishedAt'),
                    'image': article.get('urlToImage')
                } for article in articles
            ]
        })
    except Exception as error:
        return jsonify({'error': str(error), 'articles': []}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

