import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#34D399', '#FBBF24', '#F87171']; // Tailwind green, yellow, red

const SentimentPieChart = ({ sentiments }) => {
    const data = [
        { name: 'Positive', value: sentiments.positive.percent },
        { name: 'Neutral', value: sentiments.neutral.percent },
        { name: 'Negative', value: sentiments.negative.percent },
    ];

    return (
        <PieChart width={400} height={300}>
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                label
            >
                {data.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Tooltip />
            <Legend />
        </PieChart>
    );
};

export default SentimentPieChart;
