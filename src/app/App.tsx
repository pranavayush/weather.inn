import { useState, useEffect } from 'react';
import { Moon, Sun, Globe, AlertCircle } from 'lucide-react';
import { WeatherCard } from './components/WeatherCard';
import { ForecastCard } from './components/ForecastCard';
import { HourlyForecast } from './components/HourlyForecast';
import { AQICard } from './components/AQICard';
import { WeatherSuggestions } from './components/WeatherSuggestions';
import { Chatbot } from './components/Chatbot';
import { SearchBar } from './components/SearchBar';
import { LoadingAnimation } from './components/LoadingAnimation';
import { mockWeatherData, mockForecastData, mockAQIData, cityMockData } from './utils/mockData';

export default function App() {
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any>(null);
  const [aqi, setAqi] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [usingMockData, setUsingMockData] = useState(false);

  // IMPORTANT: Replace with your actual OpenWeatherMap API key
  // Get your free API key at: https://openweathermap.org/api
  const API_KEY = 'YOUR_API_KEY_HERE';
  const BASE_URL = 'https://api.openweathermap.org/data/2.5';
  const USE_MOCK_DATA = API_KEY === 'YOUR_API_KEY_HERE';

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('weatherFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    // Get user's location on load
    getCurrentLocationWeather();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const getCurrentLocationWeather = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        () => {
          // Default to Delhi if location access denied
          fetchWeatherByCity('Delhi');
        }
      );
    } else {
      fetchWeatherByCity('Delhi');
    }
  };

  const fetchWeatherByCoords = async (lat: number, lon: number) => {
    setLoading(true);
    setError('');

    if (USE_MOCK_DATA) {
      // Use mock data when API key is not set
      setTimeout(() => {
        setWeather(mockWeatherData);
        setForecast(mockForecastData);
        setAqi(mockAQIData);
        setUsingMockData(true);
        setLoading(false);
      }, 800);
      return;
    }

    try {
      // Fetch current weather
      const weatherRes = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
      );
      const weatherData = await weatherRes.json();

      if (weatherData.cod !== 200) {
        throw new Error(weatherData.message || 'Failed to fetch weather');
      }

      // Fetch 5-day forecast
      const forecastRes = await fetch(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();

      // Fetch AQI
      const aqiRes = await fetch(
        `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );
      const aqiData = await aqiRes.json();

      setWeather(weatherData);
      setForecast(forecastData);
      setAqi(aqiData);
      setUsingMockData(false);
    } catch (err: any) {
      // Fallback to mock data on error
      console.warn('API error, using mock data:', err.message);
      setWeather(mockWeatherData);
      setForecast(mockForecastData);
      setAqi(mockAQIData);
      setUsingMockData(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city: string) => {
    setLoading(true);
    setError('');

    if (USE_MOCK_DATA) {
      // Use mock data when API key is not set
      setTimeout(() => {
        const cityKey = city.toLowerCase().replace(/\s+/g, '');
        const cityData = cityMockData[cityKey] || {
          ...mockWeatherData,
          name: city,
        };

        setWeather(cityData);
        setForecast({
          ...mockForecastData,
          city: { ...mockForecastData.city, name: city }
        });
        setAqi(mockAQIData);
        setUsingMockData(true);
        setLoading(false);
      }, 800);
      return;
    }

    try {
      const weatherRes = await fetch(
        `${BASE_URL}/weather?q=${city}&units=${unit}&appid=${API_KEY}`
      );
      const weatherData = await weatherRes.json();

      if (weatherData.cod !== 200) {
        throw new Error(weatherData.message || 'City not found');
      }

      const forecastRes = await fetch(
        `${BASE_URL}/forecast?q=${city}&units=${unit}&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();

      const aqiRes = await fetch(
        `${BASE_URL}/air_pollution?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}&appid=${API_KEY}`
      );
      const aqiData = await aqiRes.json();

      setWeather(weatherData);
      setForecast(forecastData);
      setAqi(aqiData);
      setUsingMockData(false);
    } catch (err: any) {
      // Fallback to mock data on error
      console.warn('API error, using mock data:', err.message);
      const cityKey = city.toLowerCase().replace(/\s+/g, '');
      const cityData = cityMockData[cityKey] || {
        ...mockWeatherData,
        name: city,
      };

      setWeather(cityData);
      setForecast({
        ...mockForecastData,
        city: { ...mockForecastData.city, name: city }
      });
      setAqi(mockAQIData);
      setUsingMockData(true);
    } finally {
      setLoading(false);
    }
  };

  const addFavorite = (city: string) => {
    const newFavorites = [...favorites, city];
    setFavorites(newFavorites);
    localStorage.setItem('weatherFavorites', JSON.stringify(newFavorites));
  };

  const removeFavorite = (city: string) => {
    const newFavorites = favorites.filter(f => f !== city);
    setFavorites(newFavorites);
    localStorage.setItem('weatherFavorites', JSON.stringify(newFavorites));
  };

  const getBackgroundClass = () => {
    return 'bg-background text-foreground transition-colors duration-500 ease-in-out';
  };

  if (loading) {
    return (
      <div className={`min-h-screen ${getBackgroundClass()} flex items-center justify-center`}>
        <LoadingAnimation />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`min-h-screen ${getBackgroundClass()} flex items-center justify-center p-6`}>
        <div className="backdrop-blur-xl bg-card/60 border border-border rounded-[20px] p-8 max-w-md text-center shadow-2xl shadow-primary/10">
          <h2 className="text-3xl font-bold mb-4">⚠️ Error</h2>
          <p className="text-xl mb-6">{error}</p>
          <button
            onClick={() => fetchWeatherByCity('Delhi')}
            className="bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full px-8 py-3 font-semibold hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
          >
            {language === 'en' ? 'Try Again' : 'फिर से कोशिश करें'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${getBackgroundClass()} p-4 md:p-8 font-sans`}>
      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        {/* Header with controls */}
        <div className="flex justify-between items-center bg-card/40 backdrop-blur-xl border border-border rounded-[20px] p-4 shadow-lg shadow-black/5">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {language === 'en' ? 'Weather Forecast' : 'मौसम पूर्वानुमान'}
          </h1>

          <div className="flex gap-2 md:gap-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="p-2.5 rounded-full bg-background/50 hover:bg-background border border-border shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300"
              title="Toggle Language"
            >
              <Globe className="w-5 h-5 text-foreground" />
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full bg-background/50 hover:bg-background border border-border shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300"
              title="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-foreground" /> : <Moon className="w-5 h-5 text-foreground" />}
            </button>
          </div>
        </div>

        {/* Floating Search Bar container */}
        <div className="relative z-50 transform hover:scale-[1.01] transition-transform duration-300">
          <SearchBar
            onSearch={fetchWeatherByCity}
            onLocationRequest={getCurrentLocationWeather}
            favorites={favorites}
            onAddFavorite={addFavorite}
            onRemoveFavorite={removeFavorite}
            currentCity={weather?.name || ''}
            language={language}
          />
        </div>

        {weather && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
            {/* Current Weather */}
            <div className="hover:scale-[1.01] transition-transform duration-300">
              <WeatherCard data={weather} unit={unit} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {/* 5-Day Forecast */}
              {forecast && (
                <div className="hover:scale-[1.01] transition-transform duration-300">
                  <ForecastCard forecast={forecast} unit={unit} />
                </div>
              )}

              <div className="space-y-6 md:space-y-8">
                {/* Hourly Forecast */}
                {forecast && (
                  <div className="hover:scale-[1.01] transition-transform duration-300">
                    <HourlyForecast forecast={forecast} unit={unit} />
                  </div>
                )}

                {/* Air Quality Index */}
                {aqi && (
                  <div className="hover:scale-[1.01] transition-transform duration-300">
                    <AQICard aqi={aqi} />
                  </div>
                )}
              </div>
            </div>

            {/* Smart Suggestions */}
            <div className="hover:scale-[1.01] transition-transform duration-300">
              <WeatherSuggestions weather={weather} language={language} />
            </div>
          </div>
        )}

        {/* Chatbot */}
        <Chatbot weatherData={weather} language={language} />

        {/* Footer */}
        <div className="pt-12 pb-6 text-center text-muted-foreground font-medium">
          <p className="mb-2 text-sm">
            {language === 'en'
              ? '© 2026 Weather Forecast App | Powered by OpenWeatherMap API'
              : '© 2026 मौसम पूर्वानुमान ऐप | OpenWeatherMap API द्वारा संचालित'}
          </p>
          <p className="text-sm">
            {language === 'en' ? 'Developed by' : 'द्वारा विकसित'} <span className="font-bold text-primary">Pranav Ayush</span>
          </p>
        </div>
      </div>
    </div>
  );
}