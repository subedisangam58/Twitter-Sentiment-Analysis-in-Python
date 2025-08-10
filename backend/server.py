from flask import Flask, request, jsonify
from flask_cors import CORS
from label import predict_sentiment
import pandas as pd
from collections import Counter
import re
import traceback
import nltk
import os

# Ensure NLTK stopwords are available
nltk.download('stopwords')
from nltk.corpus import stopwords

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return "✅ BERT Sentiment Analysis API is running!"

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    user_input = data.get('text', '')

    if not user_input.strip():
        return jsonify({'error': 'Empty input'}), 400

    try:
        sentiment = predict_sentiment(user_input)
        return jsonify({'sentiment': sentiment})
    except Exception as e:
        print("❌ Prediction error:", str(e))
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/airline-summary')
def airline_summary():
    print("📥 Route /airline-summary triggered")
    try:
        airline_param = request.args.get('name')
        if not airline_param:
            return jsonify({"error": "Missing airline name in query param"}), 400

        # Support for limit and offset (for show more functionality)
        limit = int(request.args.get('limit', 30))
        offset = int(request.args.get('offset', 0))

        base_path = os.path.dirname(os.path.abspath(__file__))
        file_path = os.path.join(base_path, "Tweets.csv")
        print(f"📄 Loading file from: {file_path}")

        if not os.path.exists(file_path):
            print("❌ File not found")
            return jsonify({"error": "Tweets.csv not found"}), 404

        stop_words = set(stopwords.words('english'))
        print("✅ Stopwords loaded")

        df = pd.read_csv(file_path)
        print("✅ CSV Loaded. Columns:", df.columns.tolist())

        required_cols = {'airline', 'airline_sentiment', 'text', 'name', 'tweet_created'}
        if not required_cols.issubset(df.columns):
            return jsonify({"error": "CSV is missing required columns."}), 400

        df = df[['airline', 'airline_sentiment', 'text', 'name', 'tweet_created']]
        df = df.dropna(subset=['airline', 'airline_sentiment', 'text'])

        df['airline'] = df['airline'].astype(str).str.strip().str.lower()
        df['airline_sentiment'] = df['airline_sentiment'].astype(str).str.strip().str.lower()

        airline_name = airline_param.strip().lower()
        airline_df = df[df['airline'] == airline_name]
        total = len(airline_df)
        print(f"✅ {airline_param} tweet count: {total}")

        if total == 0:
            return jsonify({"error": f"No tweets found for {airline_param}"}), 404

        # Apply limit and offset
        preview_df = airline_df.iloc[offset:offset + limit]

        pos = airline_df[airline_df['airline_sentiment'] == 'positive']
        neg = airline_df[airline_df['airline_sentiment'] == 'negative']
        neu = airline_df[airline_df['airline_sentiment'] == 'neutral']

        # Extract top keywords
        def extract_keywords(tweets):
            words = []
            for text in tweets:
                tokens = re.findall(r'\b[a-zA-Z]{3,}\b', str(text).lower())
                filtered = [word for word in tokens if word not in stop_words]
                words.extend(filtered)
            return [word for word, _ in Counter(words).most_common(10)]

        # Extract common phrases
        def extract_phrases(tweets, top_n=3):
            phrases = []
            for text in tweets:
                clean = re.sub(r'[^a-zA-Z\s]', '', str(text).lower())
                phrases += re.findall(r'\b(?:\w+\s){1,3}\w+\b', clean)
            common = Counter(phrases).most_common(top_n)
            return [phrase.title() for phrase, _ in common]

        # Create tweet preview objects
        def format_tweet_row(row, airline_param):
            sentiment_label, confidence_score = predict_sentiment(row["text"])
            return {
                "username": row["name"] if pd.notnull(row["name"]) else "anonymous_user",
                "text": row["text"],
                "date": row["tweet_created"],
                "airline": airline_param.title(),
                "sentiment": sentiment_label,
                "score": round(confidence_score, 2)
            }

        # Insights
        insights = {
            "complaints": extract_phrases(neg['text']),
            "highlights": extract_phrases(pos['text'])
        }

        # Performance metrics
        satisfaction = round(len(pos) / total * 100)
        issue_resolution = round(
            sum("thank" in str(t).lower() or "resolved" in str(t).lower() for t in pos['text']) / len(pos) * 100
        ) if len(pos) > 0 else 0

        performance = {
            "satisfaction": satisfaction,
            "responseRate": 85,
            "issueResolution": issue_resolution
        }

        response = {
            "airline": airline_param,
            "totalTweets": total,
            "avgSentiment": round((len(pos) - len(neg)) / total, 2),
            "engagement": 12.4,
            "marketRank": 4,
            "sentiments": {
                "positive": {
                    "count": len(pos),
                    "percent": round(len(pos) / total * 100, 1),
                    "change": 1.2
                },
                "neutral": {
                    "count": len(neu),
                    "percent": round(len(neu) / total * 100, 1),
                    "change": -0.8
                },
                "negative": {
                    "count": len(neg),
                    "percent": round(len(neg) / total * 100, 1),
                    "change": -0.4
                }
            },
            "topKeywords": extract_keywords(airline_df['text']),
            "performance": performance,
            "insights": insights,
            "tweets": [format_tweet_row(row, airline_param) for _, row in preview_df.iterrows()]
        }

        print("✅ Summary response ready")
        return jsonify(response)

    except Exception as e:
        print("❌ ERROR:", str(e))
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route('/airlines-overview')
def airlines_overview():
    print("📥 Route /airlines-overview triggered")
    try:
        base_path = os.path.dirname(os.path.abspath(__file__))
        file_path = os.path.join(base_path, "Tweets.csv")
        if not os.path.exists(file_path):
            return jsonify({"error": "Tweets.csv not found"}), 404

        stop_words = set(stopwords.words('english'))
        df = pd.read_csv(file_path)

        required_cols = {'airline', 'airline_sentiment', 'text'}
        if not required_cols.issubset(df.columns):
            return jsonify({"error": "CSV missing required columns"}), 400

        df = df[['airline', 'airline_sentiment', 'text']].dropna()
        df['airline'] = df['airline'].astype(str).str.strip().str.lower()
        df['airline_sentiment'] = df['airline_sentiment'].astype(str).str.strip().str.lower()

        all_airlines = df['airline'].unique()
        overview = []

        for rank, airline_name in enumerate(sorted(all_airlines), 1):
            airline_df = df[df['airline'] == airline_name]
            total = len(airline_df)
            pos = airline_df[airline_df['airline_sentiment'] == 'positive']
            neg = airline_df[airline_df['airline_sentiment'] == 'negative']
            neu = airline_df[airline_df['airline_sentiment'] == 'neutral']

            satisfaction = round(len(pos) / total * 100)
            issue_resolution = round(
                sum("thank" in str(t).lower() or "resolved" in str(t).lower() for t in pos['text']) / len(pos) * 100
            ) if len(pos) > 0 else 0

            avg_sentiment = round((len(pos) - len(neg)) / total, 2)

            sentiments = {
                "positive": {
                    "count": len(pos),
                    "percent": round(len(pos) / total * 100, 1),
                    "change": 1.2
                },
                "neutral": {
                    "count": len(neu),
                    "percent": round(len(neu) / total * 100, 1),
                    "change": -0.8
                },
                "negative": {
                    "count": len(neg),
                    "percent": round(len(neg) / total * 100, 1),
                    "change": -0.4
                }
            }

            overview.append({
                "airline": airline_name.title(),
                "totalTweets": total,
                "avgSentiment": avg_sentiment,
                "marketRank": rank,
                "engagement": 12.4,
                "sentiments": sentiments,
                "performance": {
                    "satisfaction": satisfaction,
                    "issueResolution": issue_resolution
                }
            })

        print(f"✅ Overview generated for {len(overview)} airlines")
        return jsonify({"airlines": overview})

    except Exception as e:
        print("❌ ERROR:", str(e))
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("🚀 Starting dynamic airline Flask server")
    app.run(port=5050)