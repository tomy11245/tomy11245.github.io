importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

// 貼上跟 index.html 一模一樣的 firebaseConfig
firebase.initializeApp({
  apiKey: "你的_API_KEY",
  authDomain: "你的_AUTH_DOMAIN",
  projectId: "你的_PROJECT_ID",
  storageBucket: "你的_STORAGE_BUCKET",
  messagingSenderId: "你的_MESSAGING_SENDER_ID",
  appId: "你的_APP_ID"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[SW] 收到背景通知:', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: 'https://cdn-icons-png.flaticon.com/512/564/564619.png' // 測試用的圖示
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});