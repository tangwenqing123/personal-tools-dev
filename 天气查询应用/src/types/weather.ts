export interface CurrentWeather {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  date: string;
}

export interface ForecastItem {
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
}

export interface FavoriteCity {
  id: string;
  name: string;
}

export interface WeatherApiResponse {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}

export interface ForecastApiResponse {
  list: {
    dt: number;
    main: {
      temp_min: number;
      temp_max: number;
    };
    weather: {
      description: string;
      icon: string;
    }[];
  }[];
}