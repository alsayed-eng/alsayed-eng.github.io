// Runs in the browser also when the page is closed: shows that something arrived. Keeps no copy of the page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const depts = async () => { const s = await self.registration.pushManager.getSubscription(), r = await fetch('https://script.google.com/macros/s/AKfycby4Ozc3U6xkimSbej3VEeiW4bfZx8NlREWd8L1ySmRW9RIYu0i-G4rNZ7Y5tqUnovmV/exec', {method: 'POST', credentials: 'omit', signal: AbortSignal.timeout(12000), body: JSON.stringify({action: 'pushed', args: {url: s.endpoint}})}); return (await r.json()).ok.depts; };
const pages = () => self.clients.matchAll({type: 'window', includeUncontrolled: true});
self.addEventListener('push', e => e.waitUntil(Promise.all([
  depts().catch(() => []).then(l => self.registration.showNotification('وصلت معاملة جديدة إلى ' + (l.join('، ') || 'القسم'), {body: 'افتح النظام لمشاهدتها.', icon: 'icon-192.png', lang: 'ar', dir: 'rtl', tag: l.join() || 'new', renotify: true})),
  pages().then(l => l.forEach(p => p.postMessage('new')))
])));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(pages().then(l => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
