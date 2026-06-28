import type { CurrentWeather } from '../types/weather';

interface CurrentWeatherProps {
  weather: CurrentWeather;
  onAddFavorite: (city: string) => void;
  isFavorite: boolean;
}

export function CurrentWeather({ weather, onAddFavorite, isFavorite }: CurrentWeatherProps) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <div className="bg-[#1e1e1e] rounded-xl p-6 shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#e0e0e0]">{weather.city}</h2>
          <p className="text-gray-400 text-sm mt-1">{weather.date}</p>
        </div>
        <button
          onClick={() => onAddFavorite(weather.city)}
          className={`p-2 rounded-full transition-all ${
            isFavorite
              ? 'bg-yellow-500/20 text-yellow-500'
              : 'bg-gray-700 text-gray-400 hover:bg-yellow-500/20 hover:text-yellow-500'
          }`}
          title={isFavorite ? '取消收藏' : '添加收藏'}
        >
          <svg className="w-6 h-6" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <div className="mt-8 flex items-center gap-8">
        <div className="flex flex-col items-center">
          <span className="text-7xl font-bold text-[#e0e0e0]">{weather.temp}°</span>
          <span className="text-gray-400 text-sm mt-2">体感温度 {weather.feelsLike}°</span>
        </div>
        <div className="flex items-center gap-2">
          <img src={iconUrl} alt={weather.description} className="w-20 h-20" />
          <span className="text-xl text-[#e0e0e0] capitalize">{weather.description}</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="bg-[#2d2d2d] rounded-lg p-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
            <span>湿度</span>
          </div>
          <p className="text-2xl font-bold text-[#e0e0e0] mt-2">{weather.humidity}%</p>
        </div>
        <div className="bg-[#2d2d2d] rounded-lg p-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <span>风速</span>
          </div>
          <p className="text-2xl font-bold text-[#e0e0e0] mt-2">{weather.windSpeed} m/s</p>
        </div>
      </div>
    </div>
  );
}