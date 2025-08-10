import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchAirlineSummary } from '../api';
import AirlineSummary from '../components/AirlineSummary';

function AirlinePage() {
    const { airlineName } = useParams();
    const [data, setData] = useState(null);        // Summary info (metrics, sentiments, etc.)
    const [tweets, setTweets] = useState([]);      // Appending tweet chunks here
    const [offset, setOffset] = useState(0);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const limit = 10;

    const loadTweets = (append = false) => {
        setLoading(true);
        fetchAirlineSummary(airlineName, limit, append ? offset : 0)

            .then((res) => {
                console.log("✅ API Response:", res.data);
                if (!append) {
                    setData(res.data);
                    setTweets(res.data.tweets);
                    setOffset(limit);
                } else {
                    setTweets((prev) => [...prev, ...res.data.tweets]);
                    setOffset((prevOffset) => prevOffset + limit);
                }
                setLoading(false);
            })
            .catch((err) => {
                setError(err.response?.data?.error || 'Something went wrong');
                setLoading(false);
            });
    };

    useEffect(() => {
        setTweets([]);
        setOffset(0);
        setData(null);
        setError('');
        loadTweets(false); // Load first batch and summary
    }, [airlineName]);

    const handleShowMore = () => {
        loadTweets(true); // Append next batch of tweets
    };

    return (
        <div className="p-6">
            {loading && <p className="text-gray-500">Loading airline data...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {data && (
                <>
                    <AirlineSummary data={{ ...data, tweets }} />
                    {tweets.length < data.totalTweets && (
                        <div className="mt-2 flex justify-center">
                            <button
                                onClick={handleShowMore}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
                            >
                                Show More
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default AirlinePage;