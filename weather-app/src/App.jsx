import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

const API_KEY = "YOUR_API_KEY_HERE";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

      const [res1, res2] = await Promise.all([fetch(weatherUrl), fetch(forecastUrl)]);

      if (!res1.ok) throw new Error("City not found. Try again!");
      
      const weatherData = await res1.json();
      const forecastData = await res2.json();

      setWeather(weatherData);
      // Filter for noon readings to get distinct days
      setForecast(forecastData.list.filter(f => f.dt_txt.includes("12:00:00")));
      
    } catch (err) {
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