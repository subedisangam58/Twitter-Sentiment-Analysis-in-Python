import { useState } from 'react';

function TweetList({ tweets }) {
    const [filter, setFilter] = useState('all');

    if (!tweets || tweets.length === 0) return <p className="text-sm text-gray-500">No tweets found.</p>;

    const filteredTweets = tweets.filter((tweet) => {
        if (filter === 'all') return true;
        return tweet.sentiment === filter;
    });

    const categories = ['all', 'positive', 'neutral', 'negative'];

    return (
        <div className="mt-10">
            <h2 className="text-lg font-semibold text-gray-800 mb-2 border-b pb-2">Recent Tweets</h2>
            <p className="text-sm text-gray-500 mb-4">Latest customer feedback and mentions</p>

            {/* Filter buttons */}
            <div className="flex gap-2 mb-6">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-1 rounded border text-sm font-medium capitalize transition ${filter === cat
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Filtered Tweets */}
            <p className="text-sm text-gray-500 mb-3">{filteredTweets.length} tweets found</p>

            {filteredTweets.map((tweet, idx) => (
                <div
                    key={idx}
                    className="mb-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
                >
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                            <div className="bg-gray-300 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold">
                                {tweet.username.charAt(0).toUpperCase()}
                            </div>
                            <div className="text-sm font-medium text-gray-800">{tweet.username}</div>
                            <div className="text-xs text-gray-500">• {tweet.date} • {tweet.airline}</div>
                        </div>
                        <div
                            className={`text-xs font-bold px-2 py-1 rounded-full ${tweet.sentiment === 'positive'
                                    ? 'bg-green-100 text-green-700'
                                    : tweet.sentiment === 'neutral'
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : 'bg-red-100 text-red-700'
                                }`}
                        >
                            {tweet.sentiment.charAt(0).toUpperCase() + tweet.sentiment.slice(1)}
                        </div>
                    </div>
                    <p className="text-sm text-gray-800">{tweet.text}</p>
                    <p className="text-xs text-gray-500 text-right mt-2">Score: {tweet.score}</p>
                </div>
            ))}
        </div>
    );
}

export default TweetList;