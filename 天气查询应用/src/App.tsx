import { useState, useEffect, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { Favorites } from './components/Favorites';
import { LoadingSpinner } from './components/LoadingSpinner';
import { useGeolocation } from './hooks/useGeolocation';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  getCurrentWeather,
  getForecast,
  getCurrentWeatherByCoords,
  getForecastByCoords
} from './services/weatherApi';
import type { CurrentWeather as CurrentWeatherType, ForecastItem, FavoriteCity } from './types/weather';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentWeather, setCurrentWeather] = useState<CurrentWeatherType | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useLocalStorage<FavoriteCity[]>('weather-favorites', []);
  
  const { coords, loading: geolocating, error: geolocationError, refresh: refreshLocation } = useGeolocation();

  const fetchWeather = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weather, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city)
      ]);
      setCurrentWeather(weather);
      setForecast(forecastData);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取天气失败');
      setCurrentWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weather, forecastData] = await Promise.all([
        getCurrentWeatherByCoords(lat, lon),
        getForecastByCoords(lat, lon)
      ]);
      setCurrentWeather(weather);
      setForecast(forecastData);
      setSearchQuery(weather.city);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取天气失败');
      setCurrentWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (coords && !currentWeather && !loading) {
      fetchWeatherByCoords(coords.lat, coords.lon);
    }
  }, [coords, currentWeather, loading, fetchWeatherByCoords]);

  useEffect(() => {
    if (geolocationError && !currentWeather && !loading && !geolocating) {
      fetchWeather('北京');
    }
  }, [geolocationError, currentWeather, loading, geolocating, fetchWeather]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      fetchWeather(searchQuery.trim());
    }
  };

  const handleLocate = () => {
    if (!geolocating) {
      refreshLocation();
    }
  };

  const handleAddFavorite = (city: string) => {
    const existingIndex = favorites.findIndex(f => f.name === city);
    if (existingIndex >= 0) {
      setFavorites(favorites.filter(f => f.name !== city));
    } else {
      const newFavorite: FavoriteCity = {
        id: city.toLowerCase().replace(/\s+/g, '-'),
        name: city
      };
      setFavorites([...favorites, newFavorite]);
    }
  };

  const handleRemoveFavorite = (cityId: string) => {
    setFavorites(favorites.filter(f => f.id !== cityId));
  };

  const handleSelectFavorite = (city: string) => {
    setSearchQuery(city);
    fetchWeather(city);
  };

  const isFavorite = currentWeather 
    ? favorites.some(f => f.name === currentWeather.city)
    : false;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#e0e0e0] mb-2">天气查询</h1>
          <p className="text-gray-400">获取实时天气信息和未来预报</p>
        </header>

        {geolocating && !currentWeather && (
          <div className="flex flex-col items-center gap-4 py-12">
            <LoadingSpinner size="lg" />
            <p className="text-gray-400">正在获取您的位置...</p>
          </div>
        )}

        {(geolocationError && !currentWeather) && (
          <div className="bg-[#1e1e1e] rounded-xl p-6 mb-6">
            <div className="flex items-start gap-3 text-yellow-400">
              <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p>{geolocationError}</p>
                <p className="text-sm text-gray-500 mt-1">已为您显示默认城市天气</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="sticky top-4">
              <Favorites
                favorites={favorites}
                onSelectCity={handleSelectFavorite}
                onRemoveFavorite={handleRemoveFavorite}
              />
            </div>
          </div>

          <div className="lg:col-span-3 order-1 lg:order-2">
            <div className="bg-[#1e1e1e] rounded-xl p-6 shadow-lg mb-4">
              <SearchBar
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                onSearch={handleSearch}
                onLocate={handleLocate}
                loading={loading}
              />
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-3 text-red-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{error}</span>
                </div>
              </div>
            )}

            {loading && !currentWeather && (
              <div className="flex flex-col items-center gap-4 py-12">
                <LoadingSpinner size="lg" />
                <p className="text-gray-400">正在查询天气...</p>
              </div>
            )}

            {currentWeather && (
              <>
                <CurrentWeather
                  weather={currentWeather}
                  onAddFavorite={handleAddFavorite}
                  isFavorite={isFavorite}
                />
                {forecast.length > 0 && <Forecast forecast={forecast} />}
              </>
            )}

            {!loading && !error && !currentWeather && !geolocating && (
              <div className="bg-[#1e1e1e] rounded-xl p-12 text-center">
                <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-400 mb-2">开始查询天气</h3>
                <p className="text-gray-500">输入城市名称或点击定位按钮获取天气信息</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;