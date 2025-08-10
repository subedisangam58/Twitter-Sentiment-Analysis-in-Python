import pandas as pd
import matplotlib.pyplot as plt

# Load dataset
df = pd.read_csv("Tweets.csv")
df = df[['airline', 'airline_sentiment']].dropna()

# Get unique airlines
airlines = df['airline'].unique()

# Setup for subplots
num_airlines = len(airlines)
rows = (num_airlines + 2) // 3  # 3 columns layout
fig, axs = plt.subplots(rows, 3, figsize=(15, rows * 4))
axs = axs.flatten()

# Plot pie chart for each airline
for idx, airline in enumerate(airlines):
    airline_data = df[df['airline'] == airline]
    sentiment_counts = airline_data['airline_sentiment'].value_counts()

    axs[idx].pie(
        sentiment_counts,
        labels=sentiment_counts.index,
        autopct='%1.1f%%',
        colors=['#ff4d4d', '#ffcc00', '#66b266'],  # Red = negative, Yellow = neutral, Green = positive
        startangle=140
    )
    axs[idx].set_title(f"{airline} Sentiment")

# Remove any unused subplots
for j in range(idx + 1, len(axs)):
    fig.delaxes(axs[j])

plt.tight_layout()
plt.suptitle("Sentiment Distribution per Airline", fontsize=16, y=1.02)
plt.show()
