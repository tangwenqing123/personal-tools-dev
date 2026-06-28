import { useState, useCallback, useEffect } from 'react';

type PermissionStatus = 'granted' | 'denied' | 'default';

export function useNotification() {
  const [permission, setPermission] = useState<PermissionStatus>('default');

  useEffect(() => {
    if ('Notification' in window) {
      Notification.requestPermission().then(setPermission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if ('Notification' in window) {
      const status = await Notification.requestPermission();
      setPermission(status);
      return status;
    }
    return 'denied' as PermissionStatus;
  }, []);

  const sendNotification = useCallback((title: string, body: string) => {
    if (permission === 'granted' && 'Notification' in window) {
      new Notification(title, { body });
    }
  }, [permission]);

  return {
    permission,
    requestPermission,
    sendNotification,
  };
}
