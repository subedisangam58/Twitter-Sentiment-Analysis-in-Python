function InsightPanel({ insights = {} }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">Key Insights</h3>
            <p className="text-sm text-gray-500 mb-4">Analysis of customer feedback patterns</p>

            <h4 className="text-red-600 font-medium mb-2">Most Common Complaints</h4>
            <ul className="mb-4 list-disc pl-5 text-sm text-gray-700">
                {insights.complaints?.map((item, idx) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>

            <h4 className="text-green-600 font-medium mb-2">Positive Highlights</h4>
            <ul className="list-disc pl-5 text-sm text-gray-700">
                {insights.highlights?.map((item, idx) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
export default InsightPanel;