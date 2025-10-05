
// service-worker.js

self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
});

self.addEventListener('push', (event) => {
  console.log('[Service Worker] Push Received.');
  
  if (!event.data) {
    console.error('[Service Worker] Push event but no data');
    return;
  }

  try {
    const data = event.data.json();
    const title = data.title || 'Celebremos';
    const options = {
      body: data.body || 'Tienes una nueva notificación.',
      icon: '/vite.svg',
      badge: '/vite.svg'
    };

    event.waitUntil(self.registration.showNotification(title, options));
  } catch (e) {
     console.error('[Service Worker] Error parsing push data:', e);
     const title = 'Celebremos';
     const options = {
        body: event.data.text(),
        icon: '/vite.svg',
        badge: '/vite.svg'
     };
     event.waitUntil(self.registration.showNotification(title, options));
  }
});
