import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AirlinePage from './pages/AirlinePage';
import PredictPage from './pages/PredictPage';
import Sidebar from './components/Sidebar';
import ComparePage from './pages/ComparePage';
import OverViewPage from './pages/AirlinesOverviewPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/airlines/:airlineName" element={<AirlinePage />} />
            <Route path="/predict" element={<PredictPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/overview" element={<OverViewPage />} />
            <Route
              path="/"
              element={
                <div style={{ padding: 20 }}>
                  <h2>Select an airline from the sidebar</h2>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
