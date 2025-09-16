import React, { useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import { getCoordinates, getWeatherForCoords } from "./api/openMeteo.js";

const App = () => {
 const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch(cityName) {
    setError(null);
    setWeather(null);
    if (!cityName || cityName.trim() === "") {
      setError("Please enter a city name.");
      return;
    }
    setLoading(true);
    try {
      const geo = await getCoordinates(cityName.trim());
      if (!geo) {
        setError("No location found for that city. Try a different name.");
        setLoading(false);
        return;
      }

      const w = await getWeatherForCoords(geo.latitude, geo.longitude);
      const structured = {
        city: geo.name || cityName,
        country: geo.country || "",
        ...w,
      };
      setWeather(structured);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch weather. Check your network and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-300 via-yellow-10 to-orange-300 flex items-center justify-center px-4">
      <div className="max-w-lg w-full mx-auto">
        <div className="bg-gradient-to-br from-blue-500 via-black-500 to-blue-500 rounded-2xl shadow-2xl p-8 min-h-[500px] flex flex-col justify-between">
          {/* Greeting */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white">Hi Jamie 👋</h1>
            <p className="text-white/90 mt-2">
              Quickly check the weather for any city!
            </p>
          </div>

          {/* Search */}
          <SearchBar
            value={query}
            onChange={setQuery}
            onSearch={() => handleSearch(query)}
            placeholder="Enter city (e.g., Hyderabad)"
          />

          {/* Status & Results */}
          <div className="mt-6">
            {loading && (
              <div className="text-center py-8">
                <div className="inline-block animate-pulse px-6 py-3 bg-white/20 rounded-lg shadow text-white">
                  Loading...
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-600 text-white p-3 rounded">{error}</div>
            )}

            {weather && !loading && <WeatherCard weather={weather} />}

            {!weather && !loading && !error && (
              <div className="mt-6 text-center text-white/80">
                🌍 Try searching for a city to see its weather.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
