import type { FavoriteCity } from '../types/weather';

interface FavoritesProps {
  favorites: FavoriteCity[];
  onSelectCity: (city: string) => void;
  onRemoveFavorite: (cityId: string) => void;
}

export function Favorites({ favorites, onSelectCity, onRemoveFavorite }: FavoritesProps) {
  return (
    <div className="bg-[#1e1e1e] rounded-xl p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-[#e0e0e0] mb-4 flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        收藏城市
      </h3>
      {favorites.length === 0 ? (
        <p className="text-gray-500 text-sm">暂无收藏城市</p>
      ) : (
        <ul className="space-y-2">
          {favorites.map((city) => (
            <li
              key={city.id}
              className="flex items-center justify-between p-3 bg-[#2d2d2d] rounded-lg hover:bg-[#3d3d3d] transition-colors cursor-pointer group"
              onClick={() => onSelectCity(city.name)}
            >
              <span className="text-[#e0e0e0]">{city.name}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(city.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-400 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}