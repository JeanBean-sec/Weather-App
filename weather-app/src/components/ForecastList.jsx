const ForecastList = ({ forecast }) => {
  return (
    <div className="forecast-container">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {forecast.map((day) => (
          <div key={day.dt} className="forecast-item">
            <p className="date">{new Date(day.dt_txt).toLocaleDateString()}</p>
            <p className="forecast-temp">{Math.round(day.main.temp)}°C</p>
            <p>{day.weather[0].main}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;