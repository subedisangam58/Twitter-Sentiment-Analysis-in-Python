import { Link } from 'react-router-dom';
import { FaPlaneDeparture, FaChartPie, FaRocket } from 'react-icons/fa';

function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col justify-center items-center p-6">
            <div className="max-w-3xl text-center">
                <h1 className="text-5xl font-extrabold text-blue-700 mb-4">Airline Sentiment Dashboard</h1>
                <p className="text-gray-700 text-lg mb-8">
                    Analyze public sentiment across major airlines using real-time tweet analysis powered by BERT.
                    Get insights, compare airlines, and monitor performance trends.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
                    <Link
                        to="/overview"
                        className="bg-white p-6 rounded-xl shadow hover:shadow-lg border border-gray-200 flex flex-col items-center text-blue-700 transition transform hover:-translate-y-1"
                    >
                        <FaChartPie className="text-3xl mb-2" />
                        <h3 className="text-lg font-semibold">Airlines Overview</h3>
                        <p className="text-sm text-gray-600 mt-1">See global sentiment trends</p>
                    </Link>
                    <Link
                        to="/compare"
                        className="bg-white p-6 rounded-xl shadow hover:shadow-lg border border-gray-200 flex flex-col items-center text-yellow-700 transition transform hover:-translate-y-1"
                    >
                        <FaPlaneDeparture className="text-3xl mb-2" />
                        <h3 className="text-lg font-semibold">Compare Airlines</h3>
                        <p className="text-sm text-gray-600 mt-1">Evaluate and rank competitors</p>
                    </Link>
                    <Link
                        to="/predict"
                        className="bg-white p-6 rounded-xl shadow hover:shadow-lg border border-gray-200 flex flex-col items-center text-green-700 transition transform hover:-translate-y-1"
                    >
                        <FaRocket className="text-3xl mb-2" />
                        <h3 className="text-lg font-semibold">Sentiment Predictor</h3>
                        <p className="text-sm text-gray-600 mt-1">Try it with your own tweet</p>
                    </Link>
                </div>

                <footer className="text-sm text-gray-500">
                    Built for airline industry sentiment research – Powered by Flask + React + BERT
                </footer>
            </div>
        </div>
    );
}

export default HomePage;