// Сетевой шлюз: пропускает только локальный сервер и домены в зоне .ru / .рф
const ALLOWED_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

export function assertAllowedRuUrl(rawUrl) {
  const url = new URL(rawUrl, window.location.origin);
  const host = url.hostname.toLowerCase();
  const isLocal = ALLOWED_HOSTS.has(host);
  const isRu =
    host === "ru" ||
    host.endsWith(".ru") ||
    host.endsWith(".xn--p1ai");

  if (!isLocal && !isRu) {
    throw new Error(`Заблокирован внешний адрес "${host}": разрешены только .ru и localhost.`);
  }
  return url;
}

export async function ruFetch(rawUrl, options = {}) {
  const safeUrl = assertAllowedRuUrl(rawUrl);
  return fetch(safeUrl.toString(), {
    ...options,
    credentials: "same-origin",
  });
}

export function openRuWebSocket(rawUrl) {
  const safeUrl = assertAllowedRuUrl(rawUrl);
  if (safeUrl.protocol !== "ws:" && safeUrl.protocol !== "wss:") {
    throw new Error("Для WebSocket используйте протокол wss:// или ws://");
  }
  return new WebSocket(safeUrl.toString());
}
