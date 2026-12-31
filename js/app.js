import { SECTIONS, CONFIG } from "./config.js";
import { createSeedData } from "./data.js";
import {
  initStore,
  getState,
  subscribe,
  setSection,
  setActiveItem,
  setSearch,
  addMessage,
  updateSettings,
  resetLocalData,
} from "./store.js";
import {
  isThreadSection,
  getSectionItems,
  renderMessages,
  renderStoryCard,
  renderSettingsCard,
} from "./views.js";

const refs = {
  app: document.getElementById("app"),
  rail: document.getElementById("section-rail"),
  sectionTitle: document.getElementById("section-title"),
  searchInput: document.getElementById("search-input"),
  storiesStrip: document.getElementById("stories-strip"),
  itemList: document.getElementById("item-list"),
  backBtn: document.getElementById("back-btn"),
  activeAvatar: document.getElementById("active-avatar"),
  activeTitle: document.getElementById("active-title"),
  activeSubtitle: document.getElementById("active-subtitle"),
  workspaceBody: document.getElementById("workspace-body"),
  composer: document.getElementById("composer"),
  messageInput: document.getElementById("message-input"),
};

function render(state) {
  document.documentElement.dataset.theme = state.settings.theme;

  refs.rail.replaceChildren(
    ...SECTIONS.map((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rail-btn" + (sec.id === state.section ? " is-active" : "");
      btn.addEventListener("click", () => {
        setSection(sec.id);
        refs.app.classList.remove("detail-open");
      });

      const icon = document.createElement("span");
      icon.className = "rail-btn__icon";
      icon.textContent = sec.icon;

      const label = document.createElement("span");
      label.textContent = sec.label;

      btn.append(icon, label);
      return btn;
    })
  );

  const meta = SECTIONS.find((s) => s.id === state.section);
  refs.sectionTitle.textContent = meta?.fullTitle ?? CONFIG.appName;
  if (refs.searchInput.value !== state.search) {
    refs.searchInput.value = state.search;
  }

  const showStoriesStrip = state.section === "dm" || state.section === "stories";
  refs.storiesStrip.hidden = !showStoriesStrip;
  if (showStoriesStrip) {
    refs.storiesStrip.replaceChildren(
      ...state.data.stories.map((st) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "story-chip";
        chip.addEventListener("click", () => {
          setSection("stories");
          setActiveItem("stories", st.id);
          refs.app.classList.add("detail-open");
        });

        const ava = document.createElement("span");
        ava.className = "avatar";
        ava.textContent = st.initials;

        const name = document.createElement("span");
        name.textContent = st.title;

        chip.append(ava, name);
        return chip;
      })
    );
  }

  const query = state.search.trim().toLowerCase();
  const items = getSectionItems(state).filter((item) =>
    item.title.toLowerCase().includes(query)
  );
  const activeId = state.activeIds[state.section];

  refs.itemList.replaceChildren(
    ...items.map((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "list-item" + (item.id === activeId ? " is-active" : "");
      btn.addEventListener("click", () => {
        setActiveItem(state.section, item.id);
        refs.app.classList.add("detail-open");
      });

      const ava = document.createElement("span");
      ava.className = "avatar";
      ava.textContent = item.initials;

      const body = document.createElement("div");
      body.className = "list-item__body";

      const top = document.createElement("div");
      top.className = "list-item__top";

      const title = document.createElement("span");
      title.textContent = item.title;

      const lastMsg = item.messages?.at(-1);
      const time = document.createElement("span");
      time.className = "list-item__time";
      time.textContent = lastMsg?.time ?? "";

      const preview = document.createElement("div");
      preview.className = "list-item__preview";
      preview.textContent = lastMsg?.text ?? item.subtitle ?? "";

      top.append(title, time);
      body.append(top, preview);
      btn.append(ava, body);
      return btn;
    })
  );

  const active = getSectionItems(state).find((i) => i.id === activeId) ?? null;
  refs.activeAvatar.textContent = active?.initials ?? "•";
  refs.activeTitle.textContent = active?.title ?? meta?.fullTitle ?? CONFIG.appName;
  refs.activeSubtitle.textContent = active?.subtitle ?? "";

  const threadMode = isThreadSection(state.section);
  refs.composer.hidden = !threadMode || !active;

  if (threadMode) {
    renderMessages(
      refs.workspaceBody,
      active,
      state.section === "chats" || state.section === "servers"
    );
  } else if (state.section === "stories") {
    renderStoryCard(refs.workspaceBody, active);
  } else {
    renderSettingsCard(refs.workspaceBody, activeId, state.settings, {
      onUpdateSettings: updateSettings,
      onResetData: () => resetLocalData(createSeedData()),
    });
  }
}

subscribe(render);

refs.backBtn.addEventListener("click", () => {
  refs.app.classList.remove("detail-open");
});

refs.searchInput.addEventListener("input", (event) => {
  setSearch(event.target.value);
});

refs.composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = getState();
  const text = refs.messageInput.value.trim();
  const activeId = state.activeIds[state.section];
  if (!text || !activeId || !isThreadSection(state.section)) return;

  refs.messageInput.value = "";
  addMessage(state.section, activeId, {
    id: crypto.randomUUID(),
    authorId: CONFIG.currentUserId,
    author: state.settings.displayName,
    text,
    time: new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
});

initStore(createSeedData());
