from collections import Counter
import re
import pandas as pd
from wordcloud import WordCloud
import matplotlib.pyplot as plt
import nltk
from nltk.corpus import stopwords

# Download stopwords once
nltk.download('stopwords')
stop_words = set(stopwords.words('english'))

# Load CSV
df = pd.read_csv("Tweets.csv")
df = df[['airline', 'airline_sentiment', 'text']].dropna()

# Function to extract keywords without stopwords
def extract_keywords(tweets):
    words = []
    for text in tweets:
        tokens = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())  # Only alphabetic tokens
        filtered = [word for word in tokens if word not in stop_words]
        words.extend(filtered)
    return Counter(words).most_common(20)

# Analyze negative tweets
neg_tweets = df[df['airline_sentiment'] == 'negative']['text']
neg_keywords = extract_keywords(neg_tweets)
print("Top Complaints (Negative Tweets):")
print(neg_keywords)

# Analyze positive tweets
pos_tweets = df[df['airline_sentiment'] == 'positive']['text']
pos_keywords = extract_keywords(pos_tweets)
print("\nTop Praises (Positive Tweets):")
print(pos_keywords)

# Plot word clouds
neg_wc = WordCloud(width=800, height=400, background_color='white').generate_from_frequencies(dict(neg_keywords))
plt.imshow(neg_wc, interpolation='bilinear')
plt.title("Negative Sentiment WordCloud")
plt.axis('off')
plt.show()

pos_wc = WordCloud(width=800, height=400, background_color='white').generate_from_frequencies(dict(pos_keywords))
plt.imshow(pos_wc, interpolation='bilinear')
plt.title("Positive Sentiment WordCloud")
plt.axis('off')
plt.show()