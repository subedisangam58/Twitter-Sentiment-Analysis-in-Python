import SentimentPieChart from '../pages/SentimentPieChart';
import InsightPanel from '../pages/InsightPanel';
import PerformancePanel from './PerformancePanel';
import TweetList from './TweetList';
import { FaTwitter, FaSmile, FaChartBar, FaMedal } from 'react-icons/fa';

function AirlineSummary({ data }) {
    console.log("AirlineSummary data:", data);
    if (!data) return <p className="p-4">Loading...</p>;

    const {
        airline,
        totalTweets,
        avgSentiment,
        engagement,
        marketRank,
        sentiments,
        topKeywords,
        performance,
        insights
    } = data;

    return (
        <div className="p-6 font-sans text-gray-900 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-8">
                <h1 className="text-3xl font-semibold tracking-tight">{airline}</h1>
                <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-3 py-1 rounded-full">
                    Industry Rank #{marketRank}
                </span>
            </div>

            {/* Stats Grid with Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 hover:shadow-md transition">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs uppercase text-gray-500 tracking-wide">Total Tweets</h3>
                        <FaTwitter className="text-blue-500 text-lg" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900 text-center">{totalTweets.toLocaleString()}</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 hover:shadow-md transition">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs uppercase text-gray-500 tracking-wide">Avg Sentiment</h3>
                        <FaSmile className={`text-lg ${avgSentiment >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                    </div>
                    <p className={`text-2xl font-bold text-center ${avgSentiment >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {avgSentiment}
                    </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 hover:shadow-md transition">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs uppercase text-gray-500 tracking-wide">Engagement</h3>
                        <FaChartBar className="text-purple-500 text-lg" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900 text-center">{engagement}%</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 hover:shadow-md transition">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xs uppercase text-gray-500 tracking-wide">Market Position</h3>
                        <FaMedal className="text-yellow-500 text-lg" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900 text-center">#{marketRank}</p>
                </div>
            </div>

            {/* Sentiment Breakdown (Card Style) */}
            <div className="mb-10">
                <h2 className="text-lg font-semibold text-gray-800 mb-6 border-b pb-2">Sentiment Distribution</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(sentiments).map(([key, val]) => {
                        const color =
                            key === 'positive' ? 'green' :
                                key === 'neutral' ? 'yellow' :
                                    'red';

                        const trendColor =
                            val.change > 0 ? 'text-green-600 bg-green-100' :
                                val.change < 0 ? 'text-red-600 bg-red-100' :
                                    'text-gray-600 bg-gray-100';

                        const changeIcon =
                            val.change > 0 ? '↑' :
                                val.change < 0 ? '↓' : '→';

                        return (
                            <div
                                key={key}
                                className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 hover:shadow-md transition"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-sm font-medium text-gray-700">
                                        {key.charAt(0).toUpperCase() + key.slice(1)} Sentiment
                                    </h3>
                                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${trendColor}`}>
                                        {changeIcon} {Math.abs(val.change)}%
                                    </span>
                                </div>
                                <div className={`text-${color}-600 text-2xl font-bold`}>
                                    {val.percent}%
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded mt-2 mb-1">
                                    <div
                                        className={`h-full bg-${color}-500 rounded`}
                                        style={{ width: `${val.percent}%` }}
                                    ></div>
                                </div>
                                <p className="text-xs text-gray-500">
                                    {val.count.toLocaleString()} {key} tweets<br />
                                    Change: {val.change > 0 ? '+' : ''}{val.change}%
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Top Keywords */}
            <div className="mb-10">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Top Keywords</h2>
                <div className="flex flex-wrap gap-2">
                    {topKeywords.map((word, idx) => (
                        <span
                            key={idx}
                            className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
                        >
                            #{word}
                        </span>
                    ))}
                </div>
            </div>

            {/* Sentiment Pie Chart */}
            <div className="mb-10">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Sentiment Overview (Pie Chart)</h2>
                <SentimentPieChart sentiments={sentiments} />
            </div>

            {/* Performance + Insights */}
            {(performance || insights) && (
                <div className="grid md:grid-cols-2 gap-6 mt-10">
                    {performance && <PerformancePanel performance={performance} />}
                    {insights && <InsightPanel insights={insights} />}
                </div>
            )}

            <div>
                {/* Tweet List */}
                {data.tweets && <TweetList tweets={data.tweets} />}
            </div>
        </div>
    );
}

export default AirlineSummary;
