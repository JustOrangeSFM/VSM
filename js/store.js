import { CONFIG } from "./config.js";

const listeners = new Set();
let state = null;

function defaultState(seed) {
  return {
    section: "dm",
    activeIds: {
      dm: seed.dm[0]?.id ?? null,
      chats: seed.chats[0]?.id ?? null,
      servers: seed.servers[0]?.id ?? null,
      stories: seed.stories[0]?.id ?? null,
      settings: seed.settingsItems[0]?.id ?? null,
    },
    search: "",
    data: seed,
    settings: {
      displayName: "Вы",
      theme: "dark",
      serverUrl: CONFIG.defaultServerUrl,
    },
  };
}

function loadState(seed) {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (raw) return JSON.parse(raw);
  } catch {}
  return defaultState(seed);
}

function emit() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
  } catch {}
  listeners.forEach((fn) => fn(state));
}

export function initStore(seed) {
  state = loadState(seed);
  emit();
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setSection(section) {
  state = { ...state, section, search: "" };
  emit();
}

export function setActiveItem(section, id) {
  state = {
    ...state,
    activeIds: { ...state.activeIds, [section]: id },
  };
  emit();
}

export function setSearch(query) {
  state = { ...state, search: query };
  emit();
}

export function addMessage(section, threadId, message) {
  const list = state.data[section].map((item) =>
    item.id === threadId
      ? { ...item, messages: [...item.messages, message] }
      : item
  );
  state = {
    ...state,
    data: { ...state.data, [section]: list },
  };
  emit();
}

export function updateSettings(patch) {
  state = {
    ...state,
    settings: { ...state.settings, ...patch },
  };
  emit();
}

export function resetLocalData(seed) {
  try {
    localStorage.removeItem(CONFIG.storageKey);
  } catch {}
  state = defaultState(seed);
  emit();
}
