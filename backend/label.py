from transformers import pipeline

# Load custom sentiment analysis model and tokenizer
sentiment_pipeline = pipeline(
    "text-classification",
    model="bert_sentiment_model",
    tokenizer="bert_sentiment_model"
)

# Map the model's output labels to human-readable labels
label_map = {
    'LABEL_0': 'negative',
    'LABEL_1': 'neutral',
    'LABEL_2': 'positive'
}

def predict_sentiment(text):
    """
    Predicts the sentiment of the given text using a fine-tuned BERT model.

    Returns:
        tuple: (sentiment_label, confidence_score)
            sentiment_label (str): 'positive', 'neutral', or 'negative'
            confidence_score (float): model's confidence for the predicted label
    """
    result = sentiment_pipeline(text)[0]  # e.g., {'label': 'LABEL_2', 'score': 0.984}
    label = label_map.get(result['label'], 'neutral')  # fallback to 'neutral' if unknown
    score = float(result['score'])
    return label, score
