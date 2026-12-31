// Разделы приложения — легко добавлять новые или менять порядок
export const SECTIONS = [
  { id: "dm", label: "ЛС", fullTitle: "Личные сообщения", icon: "💬" },
  { id: "chats", label: "Чаты", fullTitle: "Групповые чаты", icon: "👥" },
  { id: "servers", label: "Сервера", fullTitle: "Сервера и каналы", icon: "🛰" },
  { id: "stories", label: "Истории", fullTitle: "Истории", icon: "⭕" },
  { id: "settings", label: "Настройки", fullTitle: "Настройки", icon: "⚙" },
];

export const CONFIG = {
  appName: "Pulse",
  currentUserId: "me",
  storageKey: "pulse_ru_messenger_v2",
  defaultServerUrl: "https://api.example.ru",
};
