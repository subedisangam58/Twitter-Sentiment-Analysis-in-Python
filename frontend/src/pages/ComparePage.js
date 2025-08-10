import { useState } from 'react';
import { fetchAirlineSummary } from '../api';
import { FaPlaneDeparture, FaCheckCircle } from 'react-icons/fa';

function ComparePage() {
    const airlines = [
        'Virgin America',
        'United',
        'Southwest',
        'American',
        'US Airways',
        'Delta'
    ];

    const [airline1, setAirline1] = useState('');
    const [airline2, setAirline2] = useState('');
    const [data1, setData1] = useState(null);
    const [data2, setData2] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCompare = async () => {
        if (!airline1 || !airline2 || airline1 === airline2) {
            setError('Please select two different airlines.');
            return;
        }

        setLoading(true);
        setError('');
        setData1(null);
        setData2(null);

        try {
            const [res1, res2] = await Promise.all([
                fetchAirlineSummary(airline1),
                fetchAirlineSummary(airline2)
            ]);
            setData1(res1.data);
            setData2(res2.data);
        } catch (err) {
            setError('Failed to fetch comparison data.');
        } finally {
            setLoading(false);
        }
    };

    const renderSummary = (data) => (
        <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md transition hover:scale-[1.01]">
            <h3 className="text-2xl font-semibold text-center text-blue-700 mb-4 flex justify-center items-center gap-2">
                <FaPlaneDeparture /> {data.airline}
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
                <li><strong>Total Tweets:</strong> {data.totalTweets}</li>
                <li><strong>Avg Sentiment:</strong> {data.avgSentiment}</li>
                <li><strong>Positive:</strong> {data.sentiments.positive.percent}%</li>
                <li><strong>Neutral:</strong> {data.sentiments.neutral.percent}%</li>
                <li><strong>Negative:</strong> {data.sentiments.negative.percent}%</li>
                <li><strong>Top Keywords:</strong> {data.topKeywords.join(', ')}</li>
                <li><strong>Satisfaction:</strong> {data.performance.satisfaction}%</li>
                <li><strong>Issue Resolution:</strong> {data.performance.issueResolution}%</li>
            </ul>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-purple-100 to-pink-50 p-8">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-bold text-gray-800 flex justify-center items-center gap-2">
                    <FaCheckCircle className="text-blue-600" />
                    Compare Airlines
                </h2>
                <p className="text-gray-600 mt-2">Choose two airlines to see how they compare in sentiment and performance.</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-6">
                <select
                    className="p-3 rounded-lg border border-gray-300 shadow-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={airline1}
                    onChange={(e) => setAirline1(e.target.value)}
                >
                    <option value="">Select Airline 1</option>
                    {airlines.map((name) => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>

                <select
                    className="p-3 rounded-lg border border-gray-300 shadow-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={airline2}
                    onChange={(e) => setAirline2(e.target.value)}
                >
                    <option value="">Select Airline 2</option>
                    {airlines.map((name) => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>
            </div>

            <div className="text-center">
                <button
                    onClick={handleCompare}
                    className={`px-8 py-2 text-white font-semibold rounded-full transition ${loading
                            ? 'bg-blue-300 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                    disabled={loading}
                >
                    {loading ? 'Comparing...' : 'Compare'}
                </button>
            </div>

            {error && <p className="text-center text-red-600 mt-4">{error}</p>}

            <div className="mt-10 flex flex-col lg:flex-row justify-center gap-8">
                {data1 && renderSummary(data1)}
                {data2 && renderSummary(data2)}
            </div>
        </div>
    );
}

export default ComparePage;