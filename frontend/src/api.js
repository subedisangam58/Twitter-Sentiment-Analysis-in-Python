import axios from 'axios';

const BASE_URL = 'http://localhost:5050';

export const fetchAirlineSummary = (airlineName, limit = 30, offset = 0) =>
    axios.get(`${BASE_URL}/airline-summary`, {
        params: {
            name: airlineName,
            limit,
            offset
        }
    });

export const fetchAllAirlinesOverview = () =>
    axios.get(`${BASE_URL}/airlines-overview`);