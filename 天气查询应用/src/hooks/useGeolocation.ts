import { useState, useEffect, useCallback } from 'react';

interface UseGeolocationReturn {
  coords: { lat: number; lon: number } | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useGeolocation(): UseGeolocationReturn {
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('您的浏览器不支持地理位置功能');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude
        });
        setLoading(false);
      },
      (err) => {
        let errorMessage = '获取位置失败';
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage = '您已拒绝定位权限，请手动输入城市';
            break;
          case err.POSITION_UNAVAILABLE:
            errorMessage = '位置信息不可用，请检查设备定位设置或尝试手动搜索城市';
            break;
          case err.TIMEOUT:
            errorMessage = '获取位置超时，请稍后重试';
            break;
          default:
            errorMessage = '获取位置时发生未知错误';
        }
        setError(errorMessage);
        setLoading(false);
      },
      {
        timeout: 10000,
        maximumAge: 60000,
        enableHighAccuracy: true
      }
    );
  }, []);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  return { coords, loading, error, refresh: fetchLocation };
}