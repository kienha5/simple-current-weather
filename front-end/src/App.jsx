// App.jsx (Frontend)
import { useState } from 'react';
import './App.css'; 

function App() {
  // This is our ViewModel (State)
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchWeather = async (e) => {
    e.preventDefault(); // Stop the form from refreshing the page
    if (city.trim() === "") return;

    try {
      setErrorMessage(""); // Clear old errors
      setWeatherData(null); // Clear old weather

      // We ask OUR Node.js server, NOT WeatherAPI directly!
      const response = await fetch(`http://localhost:3000/weather/${city}`);
      
      if (!response.ok) {
        throw new Error("City not found!");
      }

      const data = await response.json();
      setWeatherData(data); // Save the data to state!

    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="container">
      <h1>React Weather App</h1>

      <form onSubmit={fetchWeather}>
        <input 
          type="text" 
          value={city}
          onChange={(e) => setCity(e.target.value)} // Update state as user types
          placeholder="Enter city name" 
          required 
        />
        <button type="submit">Get Weather</button>
      </form>

      {/* CONDITIONAL RENDERING: Only show this if there is an error */}
      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

      {/* CONDITIONAL RENDERING: Only show the card if we have data */}
      {weatherData && (
        <div className="card">
          <h2 style={{ color: "#007093" }}>{weatherData.location.name}</h2>
          <p className="temperature">{Math.round(weatherData.current.temp_c)}°C</p>
          <p>Humidity: {weatherData.current.humidity}%</p>
          <p>{weatherData.current.condition.text}</p>
          <img 
            src={`https:${weatherData.current.condition.icon}`} 
            alt="weather icon" 
            className="weather-icon"
          />
        </div>
      )}
    </div>
  );
}

export default App;