function PerformancePanel({ performance = {} }) {
    const metrics = [
        { label: 'Customer Satisfaction', value: performance.satisfaction },
        { label: 'Response Rate', value: performance.responseRate },
        { label: 'Issue Resolution', value: performance.issueResolution },
    ];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-2">Performance Metrics</h3>
            <p className="text-sm text-gray-500 mb-4">Key performance indicators and benchmarks</p>
            {metrics.map((metric, idx) => (
                <div key={idx} className="mb-4">
                    <div className="flex justify-between mb-1">
                        <span>{metric.label}</span>
                        <span className="font-semibold">{metric.value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2 rounded-full">
                        <div
                            className="h-2 bg-black rounded-full"
                            style={{ width: `${metric.value}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
export default PerformancePanel;
