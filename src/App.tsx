import { useState } from 'react';
import './App.css';
import { fetchWeather } from './api';
import { useStore } from './zustand/store';
import WeatherComponent from './components/WeatherComponent';
import LoadingComponent from './components/LoadingComponent';

export default function App() {
  const [query, setQuery] = useState('');
  const {
    apiCallResponse,
    setApiCallResponse,
    setLoading,
    loading,
    resetApiCallResponse,
  } = useStore((state) => state);

  function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  const handleGetWeather = async () => {
    if (query.trim()) {
      resetApiCallResponse();
      setLoading(true);
      await delay(1500);
      const data = await fetchWeather(query);
      setLoading(false);
      setApiCallResponse(data);
    }
  };

  return (
    <div className="app-container">
      <div className="weather-card">
        <h1 className="title">Weather App</h1>
        <div className="input-section">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGetWeather()}
            type="text"
            placeholder="Enter city name"
          />
          <button onClick={handleGetWeather}>Search</button>
        </div>
        <div className="results">
          {loading && <LoadingComponent />}
          {apiCallResponse?.location && !loading && (
            <WeatherComponent apiCallResponse={apiCallResponse} />
          )}
          {!loading && !apiCallResponse?.location && ''}
        </div>
      </div>
    </div>
  );
}
