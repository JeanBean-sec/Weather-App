import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const encodedCity = encodeURIComponent(city);
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${API_KEY}&units=metric`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&appid=${API_KEY}&units=metric`;

      // Fetch sequentially to respect strict free tier rate limits
      const res1 = await fetch(weatherUrl);
      if (!res1.ok) {
        const errorData = await res1.json().catch(() => null);
        console.error("Weather fetch failed:", errorData || res1.status);
        throw new Error("City not found. Try again!");
      }
      
      const res2 = await fetch(forecastUrl);
      if (!res2.ok) {
        const errorData = await res2.json().catch(() => null);
        console.error("Forecast fetch failed:", errorData || res2.status);
        throw new Error("Failed to fetch forecast.");
      }

      const weatherData = await res1.json();
      const forecastData = await res2.json();

      setWeather(weatherData);
      // Filter for noon readings to get distinct days
      setForecast(forecastData.list.filter(f => f.dt_txt.includes("12:00:00")));
      
    } catch (err) {
      console.error("Detailed Error in Catch Block:", err);
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>☁️ WeatherApp</h1>
      <SearchBar onSearch={handleSearch} />
      
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      
      {weather && (
        <>
          <WeatherCard data={weather} />
          <ForecastList forecast={forecast} />
        </>
      )}
    </div>
  );
}

export default App;