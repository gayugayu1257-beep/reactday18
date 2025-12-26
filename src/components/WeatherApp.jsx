import { useState } from "react";
import axios from "axios";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState("");

  const getWeather = async () => {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
    );
    setTemp(res.data.main.temp);
  };

  return (
    <div className="weather-box">
      <h2>Weather App</h2>
      <input
        placeholder="Enter city"
        value={city}
        onChange={e => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Get Weather</button>
      {temp && <p className="weather-result">Temperature: {temp}°C</p>}
    </div>
  );
}

export default WeatherApp;
