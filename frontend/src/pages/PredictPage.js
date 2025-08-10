import { useState } from 'react';
import axios from 'axios';

function PredictPage() {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);

        try {
            const res = await axios.post('http://localhost:5050/predict', { text });
            const sentiment = res.data.sentiment;
            const sentimentLabel = Array.isArray(sentiment) ? sentiment[0] : sentiment;
            setResult(sentimentLabel);
        } catch (err) {
            setError(err.response?.data?.error || 'Prediction failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
            <div className="bg-white w-full max-w-xl p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
                    ✨ Sentiment Predictor
                </h2>
                <form onSubmit={handleSubmit}>
                    <textarea
                        className="w-full p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none transition"
                        placeholder="Type your text here..."
                        rows="5"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button
                        type="submit"
                        disabled={loading || !text.trim()}
                        className={`mt-4 w-full py-2 rounded-lg text-white font-semibold transition ${loading || !text.trim()
                            ? 'bg-blue-300 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg
                                    className="w-5 h-5 animate-spin"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    ></circle>
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v8z"
                                    ></path>
                                </svg>
                                Predicting...
                            </span>
                        ) : (
                            'Predict Sentiment'
                        )}
                    </button>
                </form>

                {error && (
                    <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        ❌ {error}
                    </div>
                )}

                {result && (
                    <div className="mt-6 text-center">
                        <span className="inline-block bg-green-100 text-green-800 text-lg font-medium px-4 py-2 rounded-full shadow-sm">
                            ✅ Predicted Sentiment: {result.toUpperCase()}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PredictPage;