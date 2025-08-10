import { Link } from 'react-router-dom';
import { FaHome, FaChartPie, FaPlane, FaTools, FaSearch, FaBalanceScale } from 'react-icons/fa';

const airlines = [
    'Virgin America',
    'United',
    'Southwest',
    'Delta',
    'US Airways',
    'American',
];

function Sidebar() {
    return (
        <div className="w-60 h-screen bg-white shadow-xl border-r border-gray-200 flex flex-col p-4 space-y-6">
            {/* Logo / Title */}
            <div className="flex items-center gap-2 text-blue-600">
                <FaPlane className="text-2xl" />
                <h1 className="text-xl font-bold tracking-wide">Airline Insights</h1>
            </div>

            {/* Overview */}
            <div>
                <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2 flex items-center gap-2">
                    <FaChartPie className="text-gray-500" /> Dashboard
                </h3>
                <ul className="space-y-1">
                    <li>
                        <Link
                            to="/"
                            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition"
                        >
                            <FaHome />
                            <span>Home</span>
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/overview"
                            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition"
                        >
                            <FaChartPie />
                            <span>Overview</span>
                        </Link>
                    </li>
                </ul>
            </div>

            {/* Airlines Section */}
            <div>
                <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2 flex items-center gap-2">
                    <FaPlane className="text-gray-500" /> Airlines
                </h3>
                <ul className="space-y-1">
                    {airlines.map((airline) => (
                        <li key={airline}>
                            <Link
                                to={`/airlines/${encodeURIComponent(airline)}`}
                                className="block px-3 py-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                            >
                                {airline}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Tools */}
            <div className="mt-auto">
                <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2 flex items-center gap-2">
                    <FaTools className="text-gray-500" /> Tools
                </h3>
                <ul className="space-y-1">
                    <li>
                        <Link
                            to="/predict"
                            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-green-100 hover:text-green-700 transition"
                        >
                            <FaSearch />
                            <span>Sentiment Predictor</span>
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/compare"
                            className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-yellow-100 hover:text-yellow-700 transition"
                        >
                            <FaBalanceScale />
                            <span>Compare Airlines</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default Sidebar;