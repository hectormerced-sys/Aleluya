
import React, { useState, useEffect } from 'react';
import { BellIcon, BellOffIcon } from './Icons';

// This VAPID public key is a placeholder. In a real application, you would generate
// this on your backend server (using a library like 'web-push') and provide it
// to your frontend application securely.
const VAPID_PUBLIC_KEY = 'YOUR_VAPID_PUBLIC_KEY_HERE';

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

const NotificationManager: React.FC = () => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    if (!('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) {
      console.log('Push notifications are not supported by this browser.');
      setPermission('denied');
      return;
    }

    setPermission(Notification.permission);

    navigator.serviceWorker.ready.then(reg => {
      reg.pushManager.getSubscription().then(subscription => {
        if (subscription) {
          setIsSubscribed(true);
        }
      });
    });
  }, []);

  const subscribeUser = () => {
    if (VAPID_PUBLIC_KEY === 'YOUR_VAPID_PUBLIC_KEY_HERE') {
        console.error('VAPID public key is not configured. Subscription failed.');
        alert('La configuración de notificaciones no está completa en el servidor.');
        return;
    }

    navigator.serviceWorker.ready.then(registration => {
      const applicationServerKey = urlBase64ToUint8Array(VAPID_PUBLIC_KEY);
      registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey
      })
      .then(subscription => {
        console.log('User is subscribed:', subscription);
        // In a real app, you would send this subscription object to your backend server.
        // Example: fetch('/api/subscribe', { method: 'POST', body: JSON.stringify(subscription), ... });
        setIsSubscribed(true);
        setPermission('granted');
      })
      .catch(err => {
        console.error('Failed to subscribe the user: ', err);
        setPermission('denied');
      });
    });
  };
  
  const handleClick = () => {
    if (permission === 'default') {
      Notification.requestPermission().then(result => {
        setPermission(result);
        if (result === 'granted') {
          console.log('Notification permission granted.');
          subscribeUser();
        }
      });
    } else if (permission === 'granted' && !isSubscribed) {
      subscribeUser();
    }
  };

  const getTooltip = () => {
    if (permission === 'denied') return 'Notificaciones bloqueadas';
    if (isSubscribed) return 'Suscrito a notificaciones';
    if (permission === 'granted') return 'Haz clic para completar la suscripción';
    return 'Activar notificaciones';
  };

  const renderIcon = () => {
    if (permission === 'denied') return <BellOffIcon className="h-6 w-6 text-slate-400" />;
    const iconColor = isSubscribed ? "text-amber-600" : "text-slate-700 hover:text-amber-600";
    return <BellIcon className={`h-6 w-6 transition-colors ${iconColor}`} />;
  };

  if (permission === 'denied' && !isSubscribed) return null; // Don't render if unsupported or explicitly denied from the start

  return (
    <button
      onClick={handleClick}
      disabled={permission === 'denied' || isSubscribed}
      className="relative p-1 rounded-full group disabled:cursor-default"
      aria-label={getTooltip()}
    >
      {renderIcon()}
      <div className="absolute top-full right-0 mt-2 w-max bg-slate-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
        {getTooltip()}
      </div>
    </button>
  );
};

export default NotificationManager;
