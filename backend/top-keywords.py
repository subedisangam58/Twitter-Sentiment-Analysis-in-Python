import pandas as pd
import re
from collections import Counter
import nltk
from nltk.corpus import stopwords
import matplotlib.pyplot as plt
from wordcloud import WordCloud

# Setup
nltk.download('stopwords')
stop_words = set(stopwords.words('english'))

# Load tweets
df = pd.read_csv("Tweets.csv")
tweets = df['text'].dropna().tolist()

def clean_and_tokenize(text):
    tokens = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())
    return [word for word in tokens if word not in stop_words]

# Tokenize all tweets
all_tokens = []
for tweet in tweets:
    all_tokens.extend(clean_and_tokenize(tweet))

# Count frequency
word_freq = Counter(all_tokens)
top_keywords = word_freq.most_common(30)  # Top 30

# ---------------------
# 🔵 BAR CHART
# ---------------------
words, freqs = zip(*top_keywords)
plt.figure(figsize=(12, 6))
plt.bar(words, freqs, color='skyblue')
plt.xticks(rotation=45, ha='right')
plt.title("Top 30 Keywords in Tweets")
plt.xlabel("Keyword")
plt.ylabel("Frequency")
plt.tight_layout()
plt.show()

# ---------------------
# 🟢 WORD CLOUD
# ---------------------
wc = WordCloud(width=800, height=400, background_color='white')
wc.generate_from_frequencies(dict(top_keywords))

plt.figure(figsize=(10, 5))
plt.imshow(wc, interpolation='bilinear')
plt.axis('off')
plt.title("Word Cloud of Top Keywords")
plt.show()