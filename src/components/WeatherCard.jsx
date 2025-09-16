import React from 'react'
// Mapping for Open-Meteo weathercodes to simple descriptions + emoji icon
const WEATHER_CODE_MAP = {
  0: { desc: "Clear sky", icon: "☀️" },
  1: { desc: "Mainly clear", icon: "🌤️" },
  2: { desc: "Partly cloudy", icon: "⛅" },
  3: { desc: "Overcast", icon: "☁️" },
  45: { desc: "Fog", icon: "🌫️" },
  48: { desc: "Depositing rime fog", icon: "🌫️" },
  51: { desc: "Light drizzle", icon: "🌦️" },
  53: { desc: "Moderate drizzle", icon: "🌧️" },
  55: { desc: "Dense drizzle", icon: "🌧️" },
  56: { desc: "Light freezing drizzle", icon: "🌧️" },
  57: { desc: "Dense freezing drizzle", icon: "🌧️" },
  61: { desc: "Slight rain", icon: "🌧️" },
  63: { desc: "Moderate rain", icon: "🌧️" },
  65: { desc: "Heavy rain", icon: "⛈️" },
  66: { desc: "Light freezing rain", icon: "🌧️" },
  67: { desc: "Heavy freezing rain", icon: "🌧️" },
  71: { desc: "Slight snow fall", icon: "🌨️" },
  73: { desc: "Moderate snow fall", icon: "🌨️" },
  75: { desc: "Heavy snow fall", icon: "❄️" },
  77: { desc: "Snow grains", icon: "❄️" },
  80: { desc: "Slight rain showers", icon: "🌦️" },
  81: { desc: "Moderate rain showers", icon: "🌧️" },
  82: { desc: "Violent rain showers", icon: "⛈️" },
  85: { desc: "Slight snow showers", icon: "🌨️" },
  86: { desc: "Heavy snow showers", icon: "❄️" },
  95: { desc: "Thunderstorm", icon: "⛈️" },
  96: { desc: "Thunderstorm with slight hail", icon: "⛈️" },
  99: { desc: "Thunderstorm with heavy hail", icon: "⛈️" },
};


function getCodeInfo(code) {
  return WEATHER_CODE_MAP[code] || { desc: "Unknown", icon: "🌈" };
}


const WeatherCard = ({ weather }) => {
  const { city, country, temperature, windspeed, time, weathercode, humidity, pressure } =
    weather;
  const { desc, icon } = getCodeInfo(weathercode);

  return (
    <div className="mt-6  bg-black p-6 rounded-xl shadow-lg text-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">
            {city} {country ? `, ${country}` : ""}
          </h2>
          <p className="text-sm text-white/70">
            {new Date(time).toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <div className="text-5xl">{icon}</div>
          <div className="text-lg mt-1">{desc}</div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="col-span-1">
          <div className="text-5xl font-bold">{Math.round(temperature)}°C</div>
          <div className="text-sm mt-1">Temperature</div>
        </div>

        <div className="col-span-1 flex flex-col justify-center">
          <div className="text-sm">Wind</div>
          <div className="text-lg font-medium">{windspeed.toFixed(1)} km/h</div>
        </div>

        <div className="col-span-1">
          <div className="text-sm">Humidity</div>
          <div className="text-lg font-medium">
            {humidity !== null ? `${humidity}%` : "—"}
          </div>
        </div>

        <div className="col-span-1">
          <div className="text-sm">Pressure</div>
          <div className="text-lg font-medium">
            {pressure !== null ? `${pressure} hPa` : "—"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard
