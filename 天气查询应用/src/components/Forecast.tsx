import type { ForecastItem } from '../types/weather';

interface ForecastProps {
  forecast: ForecastItem[];
}

export function Forecast({ forecast }: ForecastProps) {
  return (
    <div className="bg-[#1e1e1e] rounded-xl p-6 shadow-lg mt-4">
      <h3 className="text-lg font-semibold text-[#e0e0e0] mb-4">未来 5 天预报</h3>
      <div className="grid grid-cols-5 gap-3">
        {forecast.map((item, index) => {
          const iconUrl = `https://openweathermap.org/img/wn/${item.icon}@2x.png`;
          return (
            <div key={index} className="bg-[#2d2d2d] rounded-lg p-4 flex flex-col items-center">
              <span className="text-sm text-gray-400 mb-2">{item.date}</span>
              <img src={iconUrl} alt={item.description} className="w-10 h-10 mb-2" />
              <span className="text-xs text-gray-300 capitalize mb-2">{item.description}</span>
              <div className="flex items-center gap-2">
                <span className="text-[#e0e0e0] font-medium">{Math.round(item.tempMax)}°</span>
                <span className="text-gray-400 text-sm">{Math.round(item.tempMin)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}