self.addEventListener("push", e => e.waitUntil(
  self.registration.showNotification("Buenos días", { body: "¿Dónde te has despertado? Aún no lo has apuntado.", icon: "icon.png" })));
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(clients.openWindow("./")); });
