import pandas as pd

# Load the dataset
df = pd.read_csv("Tweets.csv")

# Check available columns
print("Columns in CSV:", df.columns.tolist())

# Extract and print unique airline names
if 'airline' in df.columns:
    airlines = df['airline'].dropna().unique()
    print("️ Unique Airlines in Dataset:")
    for airline in airlines:
        print("-", airline)
else:
    print(" 'airline' column not found in the CSV.")