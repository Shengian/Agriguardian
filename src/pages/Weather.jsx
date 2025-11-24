import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Weather = () => {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [locationPermission, setLocationPermission] = useState('prompt'); // 'prompt', 'granted', 'denied'

  // Get current location using browser geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          setLocationPermission('granted');
          setCurrentLocation({ lat: latitude, lon: longitude });
          
          // Fetch weather for current location using coordinates
          try {
            const response = await axios.get(`https://wttr.in/${latitude},${longitude}?format=j1`, {
              headers: {
                'Accept': 'application/json'
              }
            });

            const data = response.data;
            const current = data.current_condition[0];
            const nearestArea = data.nearest_area[0];
            
            const transformedWeather = {
              name: nearestArea.areaName[0].value,
              country: nearestArea.country[0].value,
              temp: current.temp_C,
              feelsLike: current.FeelsLikeC,
              humidity: current.humidity,
              windSpeed: current.windspeedKmph,
              windDir: current.winddir16Point,
              description: current.weatherDesc[0].value,
              icon: current.weatherCode,
              pressure: current.pressure,
              visibility: current.visibility,
              uvIndex: current.uvIndex,
              precipMM: current.precipMM,
            };

            setWeatherData(transformedWeather);

            // Get 5-day forecast
            const dailyForecasts = [];
            const seenDates = new Set();
            
            data.weather.forEach((day, index) => {
              if (index < 5) {
                const date = day.date;
                if (!seenDates.has(date)) {
                  seenDates.add(date);
                  dailyForecasts.push({
                    date: date,
                    temp: day.avgtempC,
                    tempMax: day.maxtempC,
                    tempMin: day.mintempC,
                    description: day.hourly[4].weatherDesc[0].value,
                    icon: day.hourly[4].weatherCode,
                    humidity: day.hourly[4].humidity,
                    windSpeed: day.hourly[4].windspeedKmph,
                  });
                }
              }
            });

            setForecastData(dailyForecasts);
            setLocation(`${nearestArea.areaName[0].value}, ${nearestArea.country[0].value}`);
            setLoading(false);
          } catch (err) {
            setError('Failed to fetch weather for your location. Please try entering a city name.');
            setLoading(false);
          }
        },
        (err) => {
          setLocationPermission('denied');
          setLoading(false);
          if (err.code === 1) {
            setError('Location access denied. Please enter a city name to get weather information.');
          } else {
            setError('Unable to get your location. Please enter a city name.');
          }
        }
      );
    } else {
      setLocationPermission('denied');
      setError('Geolocation is not supported by your browser. Please enter a city name.');
    }
  }, []);

  // Using free wttr.in API - no API key required
  const fetchWeather = async (searchLocation = null) => {
    const locationToSearch = searchLocation || location;
    
    if (!locationToSearch.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Using wttr.in free API - supports city names
      const encodedLocation = encodeURIComponent(locationToSearch);
      
      // Fetch current weather and forecast
      const response = await axios.get(`https://wttr.in/${encodedLocation}?format=j1`, {
        headers: {
          'Accept': 'application/json'
        }
      });

      const data = response.data;
      
      // Transform wttr.in data to our format
      const current = data.current_condition[0];
      const nearestArea = data.nearest_area[0];
      
      const transformedWeather = {
        name: nearestArea.areaName[0].value,
        country: nearestArea.country[0].value,
        temp: current.temp_C,
        feelsLike: current.FeelsLikeC,
        humidity: current.humidity,
        windSpeed: current.windspeedKmph,
        windDir: current.winddir16Point,
        description: current.weatherDesc[0].value,
        icon: current.weatherCode,
        pressure: current.pressure,
        visibility: current.visibility,
        uvIndex: current.uvIndex,
        precipMM: current.precipMM,
      };

      setWeatherData(transformedWeather);

      // Get 5-day forecast
      const dailyForecasts = [];
      const seenDates = new Set();
      
      data.weather.forEach((day, index) => {
        if (index < 5) {
          const date = day.date;
          if (!seenDates.has(date)) {
            seenDates.add(date);
            dailyForecasts.push({
              date: date,
              temp: day.avgtempC,
              tempMax: day.maxtempC,
              tempMin: day.mintempC,
              description: day.hourly[4].weatherDesc[0].value,
              icon: day.hourly[4].weatherCode,
              humidity: day.hourly[4].humidity,
              windSpeed: day.hourly[4].windspeedKmph,
            });
          }
        }
      });

      setForecastData(dailyForecasts);
    } catch (err) {
      if (err.response?.status === 404 || err.code === 'ERR_BAD_REQUEST') {
        setError('Location not found. Please check the city name and try again.');
      } else {
        setError('Failed to fetch weather data. Please try again.');
      }
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (weatherCode) => {
    // Map wttr.in weather codes to emoji/icons
    const iconMap = {
      '113': '☀️', // Clear/Sunny
      '116': '⛅', // Partly cloudy
      '119': '☁️', // Cloudy
      '122': '☁️', // Overcast
      '143': '🌫️', // Mist
      '176': '🌦️', // Patchy rain
      '179': '🌨️', // Patchy snow
      '182': '🌨️', // Patchy sleet
      '185': '🌧️', // Freezing drizzle
      '200': '⛈️', // Thundery outbreaks
      '227': '🌨️', // Blowing snow
      '230': '❄️', // Blizzard
      '248': '🌫️', // Fog
      '260': '🌫️', // Freezing fog
      '263': '🌦️', // Patchy light drizzle
      '266': '🌧️', // Light drizzle
      '281': '🌧️', // Freezing drizzle
      '284': '🌧️', // Heavy freezing drizzle
      '293': '🌦️', // Patchy light rain
      '296': '🌧️', // Light rain
      '299': '🌧️', // Moderate rain
      '302': '🌧️', // Heavy rain
      '305': '🌧️', // Heavy rain
      '308': '🌧️', // Heavy rain
      '311': '🌧️', // Light freezing rain
      '314': '🌧️', // Moderate/Heavy freezing rain
      '317': '🌧️', // Light sleet
      '320': '🌨️', // Moderate/Heavy sleet
      '323': '🌨️', // Patchy light snow
      '326': '🌨️', // Light snow
      '329': '🌨️', // Patchy moderate snow
      '332': '🌨️', // Moderate snow
      '335': '🌨️', // Patchy heavy snow
      '338': '❄️', // Heavy snow
      '350': '🌨️', // Ice pellets
      '353': '🌦️', // Light rain shower
      '356': '🌧️', // Moderate/Heavy rain shower
      '359': '🌧️', // Torrential rain shower
      '362': '🌨️', // Light sleet showers
      '365': '🌨️', // Moderate/Heavy sleet showers
      '368': '🌨️', // Light snow showers
      '371': '❄️', // Moderate/Heavy snow showers
      '374': '🌨️', // Light showers of ice pellets
      '377': '🌨️', // Moderate/Heavy showers of ice pellets
      '386': '⛈️', // Patchy light rain with thunder
      '389': '⛈️', // Moderate/Heavy rain with thunder
      '392': '⛈️', // Patchy light snow with thunder
      '395': '⛈️', // Moderate/Heavy snow with thunder
    };
    
    return iconMap[weatherCode] || '🌤️';
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-gold-50 via-white to-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Weather Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Get real-time weather information for your farm location
          </p>
          {loading && !weatherData && locationPermission === 'prompt' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 flex items-center justify-center space-x-2 text-gold-700"
            >
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gold-500"></div>
              <span className="text-sm font-medium">Detecting your location...</span>
            </motion.div>
          )}
        </motion.div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white gold-border rounded-xl p-6 md:p-8 mb-8 shadow-lg"
        >
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-lg font-semibold text-gray-700">
                {currentLocation ? 'Current Location Weather' : 'Search Location'}
              </label>
              {currentLocation && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setCurrentLocation(null);
                    setLocation('');
                    setWeatherData(null);
                    setForecastData(null);
                  }}
                  className="text-sm text-gold-700 hover:text-gold-800 font-medium"
                >
                  Change Location
                </motion.button>
              )}
            </div>
            {currentLocation && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-gold-50 rounded-lg border border-gold-200"
              >
                <p className="text-sm text-gray-700">
                  📍 Showing weather for your current location: <span className="font-semibold">{location}</span>
                </p>
              </motion.div>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setError('');
                }}
                onKeyPress={(e) => e.key === 'Enter' && !currentLocation && fetchWeather()}
                placeholder={currentLocation ? "Enter city name to search..." : "e.g., Mumbai, London, New York"}
                disabled={!!currentLocation}
                className={`flex-1 px-4 py-3 border-2 border-gold-300 rounded-lg focus:outline-none focus:border-gold-500 text-gray-900 ${
                  currentLocation ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
              {!currentLocation && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => fetchWeather()}
                  disabled={loading}
                  className="px-6 py-3 gold-gradient text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-shadow disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Get Weather'}
                </motion.button>
              )}
              {locationPermission === 'denied' && !currentLocation && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setLocationPermission('prompt');
                    window.location.reload();
                  }}
                  className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  Use My Location
                </motion.button>
              )}
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-red-600 text-sm"
              >
                {error}
              </motion.p>
            )}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-gray-500 text-xs"
            >
              💡 Using free wttr.in weather API - no API key required
              {locationPermission === 'prompt' && !currentLocation && (
                <span className="ml-2">• Weather will load automatically for your location</span>
              )}
            </motion.p>
          </div>
        </motion.div>

        {/* Current Weather */}
        {weatherData && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white gold-border rounded-xl p-6 md:p-8 mb-8 shadow-lg"
          >
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
              Current Weather
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-6">
                <div className="text-8xl">
                  {getWeatherIcon(weatherData.icon)}
                </div>
                <div>
                  <div className="text-5xl font-bold text-gray-900">
                    {weatherData.temp}°C
                  </div>
                  <div className="text-xl text-gray-600 capitalize">
                    {weatherData.description}
                  </div>
                  <div className="text-lg text-gray-500">
                    {weatherData.name}, {weatherData.country}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gold-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Humidity</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {weatherData.humidity}%
                  </div>
                </div>
                <div className="bg-gold-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Wind Speed</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {weatherData.windSpeed} km/h
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {weatherData.windDir}
                  </div>
                </div>
                <div className="bg-gold-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Feels Like</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {weatherData.feelsLike}°C
                  </div>
                </div>
                <div className="bg-gold-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Precipitation</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {weatherData.precipMM || 0} mm
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 5-Day Forecast */}
        {forecastData && forecastData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white gold-border rounded-xl p-6 md:p-8 shadow-lg"
          >
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
              5-Day Forecast
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {forecastData.map((forecast, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-gold-50 gold-border rounded-lg p-4 text-center"
                >
                  <div className="text-sm text-gray-600 mb-2">
                    {new Date(forecast.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="text-4xl mb-2">
                    {getWeatherIcon(forecast.icon)}
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {forecast.temp}°C
                  </div>
                  <div className="text-sm text-gray-600 capitalize">
                    {forecast.description}
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    H: {forecast.tempMax}° L: {forecast.tempMin}°
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Weather;




