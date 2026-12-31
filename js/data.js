// Начальные данные по каждому разделу (замените на ответы от вашего .ru сервера)
export function createSeedData() {
  return {
    dm: [
      {
        id: "dm-saved",
        title: "Избранное",
        subtitle: "личные заметки на устройстве",
        initials: "ИЗ",
        messages: [
          { id: "m1", authorId: "me", author: "Вы", text: "Черновик идей для мессенджера", time: "14:00" },
        ],
      },
      {
        id: "dm-alex",
        title: "Алексей",
        subtitle: "в сети",
        initials: "АЛ",
        messages: [
          { id: "m2", authorId: "alex", author: "Алексей", text: "ЛС, чаты, сервера и истории уже разнесены по модулям.", time: "14:04" },
        ],
      },
    ],
    chats: [
      {
        id: "chat-dev",
        title: "Команда разработки",
        subtitle: "12 участников",
        initials: "КР",
        messages: [
          { id: "m3", authorId: "irina", author: "Ирина", text: "Сетевой фильтр пропускает только .ru и localhost.", time: "13:50" },
        ],
      },
    ],
    servers: [
      {
        id: "srv-main",
        title: "Pulse Core · #общий",
        subtitle: "сервер · 48 онлайн",
        initials: "PC",
        messages: [
          { id: "m4", authorId: "bot", author: "Система", text: "Добро пожаловать в канал #общий.", time: "12:15" },
        ],
      },
      {
        id: "srv-releases",
        title: "Pulse Core · #релизы",
        subtitle: "сервер · только чтение",
        initials: "РЛ",
        messages: [
          { id: "m5", authorId: "bot", author: "Система", text: "Сборка v2: добавлен мобильный режим для Android.", time: "12:30" },
        ],
      },
    ],
    stories: [
      {
        id: "st-alex",
        title: "Алексей",
        subtitle: "12 минут назад",
        initials: "АЛ",
        text: "Тестирую адаптивный интерфейс на телефоне и ПК — нижняя панель переключает разделы без лагов.",
      },
      {
        id: "st-irina",
        title: "Ирина",
        subtitle: "1 час назад",
        initials: "ИР",
        text: "Все шрифты и стили локальные, ни одного запроса на зарубежные CDN.",
      },
    ],
    settingsItems: [
      { id: "set-profile", title: "Профиль", subtitle: "Имя и отображение", initials: "ПР" },
      { id: "set-appearance", title: "Оформление", subtitle: "Тёмная или светлая тема", initials: "ОФ" },
      { id: "set-network", title: "Сервер .ru", subtitle: "Проверка адреса и локальный кэш", initials: "RU" },
    ],
  };
}
