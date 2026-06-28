import type { CurrentWeather, ForecastItem, WeatherApiResponse, ForecastApiResponse } from '../types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

if (!API_KEY) {
  throw new Error('VITE_OPENWEATHER_API_KEY is not defined in environment variables');
}

const cityMap: Record<string, string> = {
  '北京': 'Beijing',
  '上海': 'Shanghai',
  '广州': 'Guangzhou',
  '深圳': 'Shenzhen',
  '杭州': 'Hangzhou',
  '南京': 'Nanjing',
  '成都': 'Chengdu',
  '重庆': 'Chongqing',
  '武汉': 'Wuhan',
  '西安': "Xi'an",
  '天津': 'Tianjin',
  '苏州': 'Suzhou',
  '郑州': 'Zhengzhou',
  '长沙': 'Changsha',
  '青岛': 'Qingdao',
  '沈阳': 'Shenyang',
  '大连': 'Dalian',
  '济南': 'Jinan',
  '合肥': 'Hefei',
  '福州': 'Fuzhou',
  '厦门': 'Xiamen',
  '南宁': 'Nanning',
  '昆明': 'Kunming',
  '贵阳': 'Guiyang',
  '南昌': 'Nanchang',
  '哈尔滨': 'Harbin',
  '长春': 'Changchun',
  '石家庄': 'Shijiazhuang',
  '太原': 'Taiyuan',
  '呼和浩特': 'Hohhot',
  '乌鲁木齐': 'Urumqi',
  '兰州': 'Lanzhou',
  '西宁': 'Xining',
  '银川': 'Yinchuan',
  '海口': 'Haikou',
  '台北': 'Taipei',
  '香港': 'Hong Kong',
  '澳门': 'Macau'
};

function translateCityName(city: string): string {
  const trimmedCity = city.trim();
  
  if (cityMap[trimmedCity]) {
    return cityMap[trimmedCity];
  }
  
  if (/^[a-zA-Z\s,-]+$/.test(trimmedCity)) {
    return trimmedCity;
  }
  
  return `${trimmedCity},CN`;
}

export async function getCurrentWeather(city: string): Promise<CurrentWeather> {
  const translatedCity = translateCityName(city);
  const response = await fetch(
    `${BASE_URL}/weather?q=${encodeURIComponent(translatedCity)}&units=metric&lang=zh_cn&appid=${API_KEY}`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('未找到该城市，请检查输入');
    }
    throw new Error('获取天气数据失败');
  }

  const data: WeatherApiResponse = await response.json();

  return {
    city: data.name,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    date: new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  };
}

export async function getForecast(city: string): Promise<ForecastItem[]> {
  const translatedCity = translateCityName(city);
  const response = await fetch(
    `${BASE_URL}/forecast?q=${encodeURIComponent(translatedCity)}&units=metric&lang=zh_cn&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error('获取天气预报失败');
  }

  const data: ForecastApiResponse = await response.json();

  const dailyData: Record<string, ForecastItem> = {};
  
  data.list.forEach(item => {
    const date = item.dt_txt.split(' ')[0];
    if (!dailyData[date] || item.main.temp_max > (dailyData[date]?.tempMax || -Infinity)) {
      dailyData[date] = {
        date: formatDate(date),
        tempMin: Math.round(item.main.temp_min),
        tempMax: Math.round(item.main.temp_max),
        description: item.weather[0].description,
        icon: item.weather[0].icon
      };
    }
  });

  return Object.values(dailyData).slice(0, 5);
}

export async function getCurrentWeatherByCoords(lat: number, lon: number): Promise<CurrentWeather> {
  const response = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&lang=zh_cn&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error('获取天气数据失败');
  }

  const data: WeatherApiResponse = await response.json();

  return {
    city: data.name,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    date: new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  };
}

export async function getForecastByCoords(lat: number, lon: number): Promise<ForecastItem[]> {
  const response = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&lang=zh_cn&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error('获取天气预报失败');
  }

  const data: ForecastApiResponse = await response.json();

  const dailyData: Record<string, ForecastItem> = {};
  
  data.list.forEach(item => {
    const date = item.dt_txt.split(' ')[0];
    if (!dailyData[date] || item.main.temp_max > (dailyData[date]?.tempMax || -Infinity)) {
      dailyData[date] = {
        date: formatDate(date),
        tempMin: Math.round(item.main.temp_min),
        tempMax: Math.round(item.main.temp_max),
        description: item.weather[0].description,
        icon: item.weather[0].icon
      };
    }
  });

  return Object.values(dailyData).slice(0, 5);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric'
  });
}