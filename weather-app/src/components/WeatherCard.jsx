const WeatherCard = ({ data }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <h2>{data.name}</h2>
      <img src={iconUrl} alt={data.weather[0].description} />
      <div className="temp">{Math.round(data.main.temp)}°C</div>
      <p style={{textTransform: 'capitalize'}}>{data.weather[0].description}</p>
      <div className="details">
        <p>💧 Humidity: {data.main.humidity}% | 💨 Wind: {data.wind.speed}m/s</p>
      </div>
    </div>
  );
};

export default WeatherCard;