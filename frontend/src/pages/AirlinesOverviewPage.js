import { useEffect, useState } from 'react';
import { fetchAllAirlinesOverview } from '../api';
import { FaPlane, FaSmile, FaMeh, FaFrown } from 'react-icons/fa';

function AirlinesOverviewPage() {
    const [airlines, setAirlines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchAllAirlinesOverview()
            .then((res) => {
                // If response is an array, update state
                if (Array.isArray(res.data.airlines)) {
                    setAirlines(res.data.airlines);
                } else {
                    console.error("Unexpected response format:", res.data);
                    setError("Invalid data received from server.");
                }
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError('Failed to fetch airline data.');
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p className="text-center mt-10 text-gray-500">Loading airline overview...</p>;
    }

    if (error) {
        return <p className="text-center mt-10 text-red-600">{error}</p>;
    }

    return (
        <div className="p-6 min-h-screen bg-gradient-to-br from-blue-50 to-white">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">Airlines Overview</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {airlines.map((airline, idx) => (
                    <div
                        key={idx}
                        className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition p-6 flex flex-col justify-between"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-semibold text-gray-800">{airline.airline}</h2>
                            <FaPlane className="text-blue-500 text-2xl" />
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                            Tweets Analyzed: <span className="font-medium text-gray-800">{airline.totalTweets}</span>
                        </div>
                        <div className="flex flex-col gap-2 mt-4 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="flex items-center gap-2 text-green-600"><FaSmile /> Positive</span>
                                <span>{airline.sentiments.positive.percent}%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="flex items-center gap-2 text-yellow-600"><FaMeh /> Neutral</span>
                                <span>{airline.sentiments.neutral.percent}%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="flex items-center gap-2 text-red-600"><FaFrown /> Negative</span>
                                <span>{airline.sentiments.negative.percent}%</span>
                            </div>
                        </div>
                        <div className="mt-6 text-sm text-gray-500">
                            Avg Sentiment Score:{' '}
                            <span className={`font-medium ${airline.avgSentiment >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {airline.avgSentiment}
                            </span>
                        </div>
                        <div className="text-sm text-gray-500">
                            Market Rank:{' '}
                            <span className="font-semibold text-gray-700">#{airline.marketRank}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AirlinesOverviewPage;