import React, { useState } from 'react';
import './Weather.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloud, faSun, faCloudRain, faSnowflake } from '@fortawesome/free-solid-svg-icons';

function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const API_KEY = '2bfe4fbeb6674ade889ee99c784b8fcc';

  const getWeather = async () => {
    if (!city) {
      alert('Please enter a city name');
      return;
    }

    setLoading(true);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        alert('City not found');
        setWeather(null);
      }
    } catch (error) {
      alert('Error fetching data');
    }

    setLoading(false);
  };

  // ✅ Function to get correct weather icon
  const getWeatherIcon = (main) => {
    switch (main) {
      case 'Clear':
        return faSun;
      case 'Clouds':
        return faCloud;
      case 'Rain':
        return faCloudRain;
      case 'Snow':
        return faSnowflake;
      default:
        return faCloud;
    }
  };

  return (
    <div className="container">
      <h1>🌤️ Weather App</h1>

      <div className="search-box">
        <input
          placeholder="Enter city name..."
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button id="submit-btn" onClick={getWeather}>
          {loading ? 'Loading...' : 'Get Weather'}
        </button>
      </div>

      {weather && weather.main ? (
        <div className="weather-info">
          <h2>{weather.name}</h2>
          <FontAwesomeIcon
            icon={getWeatherIcon(weather.weather[0].main)}
            style={{ fontSize: '4rem', color: 'skyblue' }}
          />
          <h1>{Math.round(weather.main.temp)}°C</h1>
          <h3>{weather.weather[0].main}</h3>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      ) : (
        !loading && <p className="info-text">Type a city and click "Get Weather"</p>
      )}
    </div>
  );
}

export default Weather;
