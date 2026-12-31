// Отдельные рендеры для переписок, историй и настроек
import { CONFIG } from "./config.js";
import { assertAllowedRuUrl } from "./network.js";

export function isThreadSection(section) {
  return section === "dm" || section === "chats" || section === "servers";
}

export function getSectionItems(state) {
  if (state.section === "settings") return state.data.settingsItems;
  return state.data[state.section] ?? [];
}

export function renderMessages(container, thread, showAuthors) {
  const nodes = (thread?.messages ?? []).map((msg) => {
    const bubble = document.createElement("div");
    bubble.className =
      "msg" + (msg.authorId === CONFIG.currentUserId ? " msg--out" : "");

    if (showAuthors && msg.authorId !== CONFIG.currentUserId) {
      const author = document.createElement("span");
      author.className = "msg__author";
      author.textContent = msg.author;
      bubble.append(author);
    }

    const body = document.createElement("span");
    body.textContent = msg.text;

    const time = document.createElement("span");
    time.className = "msg__time";
    time.textContent = msg.time;

    bubble.append(body, time);
    return bubble;
  });

  container.replaceChildren(...nodes);
  container.scrollTop = container.scrollHeight;
}

export function renderStoryCard(container, story) {
  if (!story) {
    container.replaceChildren();
    return;
  }
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h2");
  title.className = "card__title";
  title.textContent = story.title;

  const meta = document.createElement("div");
  meta.className = "workspace__subtitle";
  meta.textContent = story.subtitle;

  const text = document.createElement("p");
  text.className = "card__text";
  text.textContent = story.text;

  card.append(title, meta, text);
  container.replaceChildren(card);
}

export function renderSettingsCard(container, activeId, settings, handlers) {
  const card = document.createElement("div");
  card.className = "card";

  if (activeId === "set-profile") {
    const title = document.createElement("h2");
    title.className = "card__title";
    title.textContent = "Профиль";

    const input = document.createElement("input");
    input.className = "input";
    input.value = settings.displayName;
    input.placeholder = "Ваше имя";

    const save = document.createElement("button");
    save.className = "btn-primary";
    save.type = "button";
    save.textContent = "Сохранить имя";
    save.addEventListener("click", () => {
      const name = input.value.trim();
      if (name) handlers.onUpdateSettings({ displayName: name });
    });

    card.append(title, input, save);
  } else if (activeId === "set-appearance") {
    const title = document.createElement("h2");
    title.className = "card__title";
    title.textContent = "Оформление";

    const row = document.createElement("div");
    row.className = "setting-row";

    const label = document.createElement("span");
    label.textContent =
      settings.theme === "dark" ? "Тёмная тема" : "Светлая тема";

    const toggle = document.createElement("button");
    toggle.className = "btn-secondary";
    toggle.type = "button";
    toggle.textContent =
      settings.theme === "dark" ? "Включить светлую" : "Включить тёмную";
    toggle.addEventListener("click", () => {
      handlers.onUpdateSettings({
        theme: settings.theme === "dark" ? "light" : "dark",
      });
    });

    row.append(label, toggle);
    card.append(title, row);
  } else {
    const title = document.createElement("h2");
    title.className = "card__title";
    title.textContent = "Сервер в зоне .ru";

    const desc = document.createElement("p");
    desc.className = "card__text";
    desc.textContent =
      "Сетевой модуль и политика CSP разрешают подключения только к localhost и доменам .ru / .рф.";

    const input = document.createElement("input");
    input.className = "input";
    input.value = settings.serverUrl;

    const status = document.createElement("div");
    status.className = "workspace__subtitle";

    const save = document.createElement("button");
    save.className = "btn-primary";
    save.type = "button";
    save.textContent = "Проверить и сохранить";
    save.addEventListener("click", () => {
      try {
        const checked = assertAllowedRuUrl(input.value.trim());
        status.className = "workspace__subtitle";
        status.textContent = `Адрес разрешён: ${checked.origin}`;
        handlers.onUpdateSettings({ serverUrl: checked.origin });
      } catch (err) {
        status.className = "error-text";
        status.textContent = err.message;
      }
    });

    const reset = document.createElement("button");
    reset.className = "btn-secondary";
    reset.type = "button";
    reset.textContent = "Сбросить локальные данные";
    reset.addEventListener("click", handlers.onResetData);

    card.append(title, desc, input, status, save, reset);
  }

  container.replaceChildren(card);
}
