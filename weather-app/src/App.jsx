import { useEffect, useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [background, setBackground] = useState("default-bg");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  const apiKey = "657360eab98397856ea49ff66ffc9262";

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await fetchWeatherByCoords(latitude, longitude);
        },
        (error) => {
          console.log("Location access denied:", error);
          setError("📍 Please allow location or search manually.");
        }
      );
    } else {
      setError("Geolocation not supported by your browser.");
    }
  }, []);


  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();
      setWeather(data);
      updateBackground(data.weather[0].main);
      setError("");
    } catch {
      setError("Unable to fetch location weather.");
    }
  };


  const fetchWeatherByCity = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();
      if (data.cod === "404") {
        setWeather(null);
        setError("❌ City not found.");
      } else {
        setWeather(data);
        updateBackground(data.weather[0].main);
        setError("");
      }
    } catch {
      setError("Error fetching city weather.");
    }
    setCity("");
  };

  const updateBackground = (weatherType) => {
    switch (weatherType.toLowerCase()) {
      case "clear":
        setBackground("sunny");
        break;
      case "clouds":
        setBackground("cloudy");
        break;
      case "rain":
        setBackground("rainy");
        break;
      case "snow":
        setBackground("snowy");
        break;
      default:
        setBackground("default-bg");
    }
  };

  return (
    <div className={`app ${background}`}>
      <div className="container">
        <h1 className="title">🌍 WeatherNow</h1>
        <p className="clock">🕓 {time}</p>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeatherByCity}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && <WeatherCard data={weather} />}
      </div>
    </div>
  );
}

export default App;
