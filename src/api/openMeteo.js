// 1) Geocoding using Open-Meteo's geocoding API
export async function getCoordinates(cityName) {
  // Open-Meteo geocoding:
  // https://geocoding-api.open-meteo.com/v1/search?name=Hyderabad&count=1
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Geocoding request failed");
  const data = await res.json();
  if (!data || !data.results || data.results.length === 0) return null;

  // return the best match
  const best = data.results[0];
  return {
    name: best.name,
    country: best.country,
    latitude: best.latitude,
    longitude: best.longitude,
  };
}

// 2) Fetch weather for coordinates
export async function getWeatherForCoords(lat, lon) {
  // We want current weather (temperature, windspeed, weathercode)
  // And hourly relative humidity & surface pressure so we can get the latest
  // timezone=auto helps return times in local timezone
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current_weather: true,
    hourly: "relativehumidity_2m,surface_pressure",
    timezone: "auto",
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather request failed");
  const data = await res.json();

  // current_weather contains: temperature (°C), windspeed (m/s or km/h?), windspeed is km/h by default for Open-Meteo?
  // Per Open-Meteo docs, windspeed is in km/h when using certain parameters/timezones; current_weather windspeeds are in km/h.
  const current = data.current_weather || null;
  // hourly arrays and times
  const hourly = data.hourly || null;

  let humidity = null;
  let pressure = null;

  if (hourly && hourly.time && hourly.time.length > 0) {
    // Find the index in hourly.time that matches current.time (both are local time strings)
    const targetTime = current ? current.time : null;
    if (targetTime) {
      const idx = hourly.time.indexOf(targetTime);
      if (idx !== -1) {
        humidity = hourly.relativehumidity_2m ? hourly.relativehumidity_2m[idx] : null;
        pressure = hourly.surface_pressure ? hourly.surface_pressure[idx] : null;
      } else {
        // fallback: take the last available (closest)
        const last = hourly.time.length - 1;
        humidity = hourly.relativehumidity_2m ? hourly.relativehumidity_2m[last] : null;
        pressure = hourly.surface_pressure ? hourly.surface_pressure[last] : null;
      }
    }
  }

  return {
    temperature: current ? current.temperature : null,
    windspeed: current ? current.windspeed : 0,
    time: current ? current.time : new Date().toISOString(),
    weathercode: current ? current.weathercode : null,
    humidity: humidity,
    pressure: pressure,
  };
}
