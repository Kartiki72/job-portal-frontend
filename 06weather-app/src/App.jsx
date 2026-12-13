import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState("")
  
  return (
  
      <div className="weather-app">
        <h1>🌦️ Weather App</h1>
      
        <p>Check your city's weather</p>

        <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}/>

        <button onClick={() => alert(city || "Enter a city name")}>
          Search
         </button>

         <div claaName="weather-card">
           <h2>{city} </h2>
           <h1>☀️ 30°C</h1>
           <p>Sunny</p>
           <p>💧 Hummidity:60%</p>
           <p>💨 Wind Speed: 10 km/h</p>
           
           </div>
         </div>
  );
}
export default App;
