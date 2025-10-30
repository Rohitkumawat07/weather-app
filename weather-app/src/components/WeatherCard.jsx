import "./WeatherCard.css";

function WeatherCard({ data }) {
  if (!data || !data.weather) return null;

  return (
    <div className="weather-card">
      <h2 className="city">
        {data.name}, <span>{data.sys.country}</span>
      </h2>

      <div className="temp">{Math.round(data.main.temp)}°C</div>

      <div className="weather-info">
        <p>🤒 Feels like: {Math.round(data.main.feels_like)}°C</p>
        <p>☁️ Condition: {data.weather[0].main}</p>
        <p>💧 Humidity: {data.main.humidity}%</p>
        <p>💨 Wind: {data.wind.speed} m/s</p>
      </div>

      <div className="glow-bar"></div>
    </div>
  );
}

export default WeatherCard;
