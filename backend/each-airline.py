import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from collections import Counter
import re
from wordcloud import WordCloud
import nltk
from nltk.corpus import stopwords

# Setup
nltk.download('stopwords')
stop_words = set(stopwords.words('english'))

# Load CSV
df = pd.read_csv("Tweets.csv")
df = df[['airline', 'airline_sentiment', 'text']].dropna()

# 1. Sentiment breakdown per airline
sentiment_breakdown = df.groupby(['airline', 'airline_sentiment']).size().unstack().fillna(0)
print("📊 Sentiment Breakdown by Airline:\n")
print(sentiment_breakdown)

# 2. Optional: Stacked Bar Chart
sentiment_breakdown.plot(kind='bar', stacked=True, figsize=(10, 6), colormap='coolwarm')
plt.title("Sentiment Distribution per Airline")
plt.xlabel("Airline")
plt.ylabel("Number of Tweets")
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

# 3. Function to extract keywords from tweets (removing stopwords)
def extract_keywords(tweets):
    words = []
    for text in tweets:
        tokens = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())
        filtered = [word for word in tokens if word not in stop_words]
        words.extend(filtered)
    return Counter(words).most_common(20)

# 4. Print Top Complaints and Praises per Airline
for airline in df['airline'].unique():
    print(f"\n🛫 {airline} Sentiment Analysis:")

    neg_tweets = df[(df['airline'] == airline) & (df['airline_sentiment'] == 'negative')]['text']
    pos_tweets = df[(df['airline'] == airline) & (df['airline_sentiment'] == 'positive')]['text']

    neg_keywords = extract_keywords(neg_tweets)
    pos_keywords = extract_keywords(pos_tweets)

    print("  Top Complaints:", [word for word, _ in neg_keywords[:10]])
    print("  Top Praises:", [word for word, _ in pos_keywords[:10]])

    # Optional: Show WordClouds for visual insight
    if neg_keywords:
        WordCloud(width=600, height=300, background_color='white')\
            .generate_from_frequencies(dict(neg_keywords)).to_image().show(title=f"{airline} Complaints")

    if pos_keywords:
        WordCloud(width=600, height=300, background_color='white')\
            .generate_from_frequencies(dict(pos_keywords)).to_image().show(title=f"{airline} Praises")