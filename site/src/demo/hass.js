// A stand-in for the part of Home Assistant the card talks to: the
// elements it draws with, and a `hass` object that holds the made-up
// market's sensors and answers the card's requests.
import bundled from "./mdi.json";
import HA_WORDS from "../i18n/ha-words.json";

// The symbols the card itself names come with the page; the whole set is
// fetched the first time something else is asked for.
const icons = { ...bundled };
const waiting = new Set();
let allIcons = null;
let iconsUrl = "";

export function setIconsUrl(url) {
  iconsUrl = url;
}

export function loadAllIcons() {
  if (!allIcons) {
    allIcons = fetch(iconsUrl)
      .then((response) => response.json())
      .then((set) => {
        Object.assign(icons, set);
        for (const element of waiting) element._draw();
        waiting.clear();
        return icons;
      })
      .catch(() => icons);
  }
  return allIcons;
}

const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Home Assistant's own words for its action picker, read from its frontend.
let pickerLanguage = "en";
const haWords = () => HA_WORDS[pickerLanguage] || HA_WORDS.en;
const ACTION_FIELDS = {
  navigate: ["navigation_path", "navigation_path", "/lovelace/markets"],
  url: ["url_path", "url_path", "https://example.com"],
  "perform-action": ["perform_action", "action", "light.turn_on"],
};

const SELECTOR_STYLE = `
  :host { display: block; position: relative; font: inherit; }
  .box {
    display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 12px; box-sizing: border-box;
    border-radius: 6px 6px 0 0; border-bottom: 1px solid var(--secondary-text-color, #727272);
    background: var(--input-fill-color, rgb(127 127 127 / 0.12)); color: var(--primary-text-color);
  }
  .box:focus-within { border-bottom: 2px solid var(--primary-color, #03a9f4); }
  .box + .box { margin-top: 8px; }
  input, select {
    flex: 1; min-width: 0; height: 46px; border: 0; outline: 0; background: none; color: inherit; font: inherit;
  }
  select option { color: #212121; background: #fff; }
  button.clear { border: 0; background: none; color: var(--secondary-text-color); cursor: pointer; font-size: 18px; line-height: 1; padding: 4px; }
  ha-icon { flex: none; color: var(--secondary-text-color); }
  .list {
    position: absolute; z-index: 50; left: 0; right: 0; top: 100%; max-height: 264px; overflow-y: auto; margin: 2px 0 0; padding: 4px 0;
    list-style: none; border-radius: 8px; background: var(--card-background-color, #fff); color: var(--primary-text-color);
    box-shadow: 0 4px 18px rgb(0 0 0 / 0.3);
  }
  .list li { display: flex; align-items: center; gap: 12px; padding: 7px 12px; cursor: pointer; font-size: 0.92em; }
  .list li:hover, .list li.is-active { background: rgb(127 127 127 / 0.16); }
  .list .none { cursor: default; color: var(--secondary-text-color); }
`;

// ---------------------------------------------------------------- elements

export function defineElements() {
  defineSelector();
  if (!customElements.get("ha-card")) {
    customElements.define(
      "ha-card",
      class extends HTMLElement {
        constructor() {
          super();
          this.attachShadow({ mode: "open" }).innerHTML = `<style>
            :host {
              display: block;
              box-sizing: border-box;
              position: relative;
              background: var(--ha-card-background, var(--card-background-color, #fff));
              border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
              border-radius: var(--ha-card-border-radius, 12px);
              color: var(--primary-text-color);
              transition: background-color .25s, border-color .25s;
            }
          </style><slot></slot>`;
        }
      },
    );
  }
  if (!customElements.get("ha-icon")) {
    customElements.define(
      "ha-icon",
      class extends HTMLElement {
        static get observedAttributes() {
          return ["icon"];
        }
        constructor() {
          super();
          this.attachShadow({ mode: "open" });
        }
        set icon(value) {
          this._icon = value;
          this._draw();
        }
        get icon() {
          return this._icon;
        }
        attributeChangedCallback(_name, _old, value) {
          this._icon = value;
          this._draw();
        }
        connectedCallback() {
          this._draw();
        }
        disconnectedCallback() {
          waiting.delete(this);
        }
        _draw() {
          const name = String(this._icon || "").replace(/^mdi:/, "");
          const path = icons[name] || "";
          if (name && !path && this.isConnected) {
            // Not in the small set: wait for the whole one.
            waiting.add(this);
            loadAllIcons();
          }
          this.shadowRoot.innerHTML = `<style>
            :host { display: inline-flex; align-items: center; justify-content: center;
              width: var(--mdc-icon-size, 24px); height: var(--mdc-icon-size, 24px); vertical-align: middle; }
            svg { width: 100%; height: 100%; fill: currentColor; display: block; }
          </style><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
        }
      },
    );
  }
}

// Home Assistant's own picker, as far as the cards' editors use it: a symbol,
// a tap action and the integration's entry. It takes `selector` and `value` and answers with a
// "value-changed" event, as the real one does.
function defineSelector() {
  if (customElements.get("ha-selector")) return;
  customElements.define(
    "ha-selector",
    class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._value = undefined;
        this._selector = {};
      }
      set selector(selector) {
        this._selector = selector || {};
        this._build();
      }
      get selector() {
        return this._selector;
      }
      set value(value) {
        this._value = value;
        this._sync();
      }
      get value() {
        return this._value;
      }
      set hass(_hass) {}
      connectedCallback() {
        this._build();
      }
      _emit(value) {
        this._value = value;
        this.dispatchEvent(new CustomEvent("value-changed", { detail: { value }, bubbles: true, composed: true }));
      }
      _build() {
        if (!this.isConnected) return;
        if ("icon" in this._selector) this._buildIcon();
        else if ("ui_action" in this._selector) this._buildAction();
        else if ("navigation" in this._selector) this._buildPath();
        else this.shadowRoot.innerHTML = "";
        this._sync();
      }
      _sync() {
        const root = this.shadowRoot;
        if ("navigation" in this._selector) {
          const input = root.querySelector("input");
          if (input && !input.matches(":focus")) input.value = this._value || "";
        } else if ("icon" in this._selector) {
          const input = root.querySelector("input");
          if (!input) return;
          if (!input.matches(":focus")) input.value = this._value || "";
          root.querySelector("ha-icon").icon = this._value || "";
          root.querySelector(".clear").hidden = !this._value;
        } else if ("ui_action" in this._selector) {
          const select = root.querySelector("select.action");
          if (!select) return;
          const action = (this._value && this._value.action) || "";
          select.value = action;
          const field = ACTION_FIELDS[action];
          const row = root.querySelector(".extra");
          row.hidden = !field;
          if (field) {
            const input = row.querySelector("input");
            input.placeholder = field[2];
            input.setAttribute("aria-label", haWords()[field[1]]);
            if (!input.matches(":focus")) input.value = (this._value && this._value[field[0]]) || "";
          }
        }
      }
      // A dashboard path: a plain field here, the demo has no dashboards.
      _buildPath() {
        this.shadowRoot.innerHTML = `<style>${SELECTOR_STYLE}</style>
          <div class="box"><input type="text" autocomplete="off" spellcheck="false" placeholder="/lovelace/markets"></div>`;
        const input = this.shadowRoot.querySelector("input");
        input.addEventListener("change", () => this._emit(input.value || undefined));
      }
      _buildIcon() {
        const root = this.shadowRoot;
        root.innerHTML = `<style>${SELECTOR_STYLE}</style>
          <div class="box">
            <ha-icon></ha-icon>
            <input type="text" autocomplete="off" spellcheck="false" placeholder="mdi:" aria-label="Icon">
            <button class="clear" type="button" aria-label="Clear" hidden>&times;</button>
          </div>
          <ul class="list" hidden></ul>`;
        const input = root.querySelector("input");
        const list = root.querySelector(".list");
        let open = false;
        const show = async () => {
          open = true;
          const set = await loadAllIcons();
          if (!open) return;
          const words = input.value.replace(/^mdi:/, "").toLowerCase().split(/[\s-]+/).filter(Boolean);
          const hits = [];
          for (const name of Object.keys(set)) {
            if (words.every((word) => name.includes(word))) hits.push(name);
            if (hits.length >= 80) break;
          }
          list.innerHTML = hits.length
            ? hits.map((name) => `<li data-name="${name}"><ha-icon icon="mdi:${name}"></ha-icon>mdi:${escapeHtml(name)}</li>`).join("")
            : '<li class="none">No matching icon</li>';
          list.hidden = false;
        };
        const close = () => {
          open = false;
          list.hidden = true;
        };
        input.addEventListener("focus", show);
        input.addEventListener("input", show);
        input.addEventListener("keydown", (event) => {
          if (event.key === "Escape") {
            close();
            input.blur();
          } else if (event.key === "Enter") {
            const first = list.querySelector("li[data-name]");
            if (first && !list.hidden) pick(first.dataset.name);
          }
        });
        input.addEventListener("blur", () => setTimeout(close, 150));
        const pick = (name) => {
          input.value = `mdi:${name}`;
          close();
          input.blur();
          this._emit(`mdi:${name}`);
          this._sync();
        };
        // mousedown, so the pick lands before the field loses the focus.
        list.addEventListener("mousedown", (event) => {
          const item = event.target.closest("li[data-name]");
          if (!item) return;
          event.preventDefault();
          pick(item.dataset.name);
        });
        root.querySelector(".clear").addEventListener("click", () => {
          input.value = "";
          this._emit(undefined);
          this._sync();
        });
      }
      _buildAction() {
        const root = this.shadowRoot;
        const words = haWords();
        const actions = (this._selector.ui_action && this._selector.ui_action.actions) || Object.keys(words.actions);
        root.innerHTML = `<style>${SELECTOR_STYLE}</style>
          <div class="box">
            <select class="action" aria-label="${escapeHtml(words.action)}">
              <option value="">${escapeHtml(words.actions.default)}</option>
              ${actions.map((action) => `<option value="${action}">${escapeHtml(words.actions[action] || action)}</option>`).join("")}
            </select>
          </div>
          <div class="box extra" hidden><input type="text" autocomplete="off" spellcheck="false"></div>`;
        const select = root.querySelector("select");
        const input = root.querySelector(".extra input");
        select.addEventListener("change", () => {
          this._emit(select.value ? { action: select.value } : undefined);
          this._sync();
        });
        input.addEventListener("change", () => {
          const field = ACTION_FIELDS[select.value];
          if (!field) return;
          const value = { action: select.value };
          if (input.value) value[field[0]] = input.value;
          this._emit(value);
        });
      }
    },
  );
}

// ---------------------------------------------------------------- hass

// `source()` returns the market as it stands right now: its sensors and
// what answers the card's requests.
export function createBackend({ source, news, onRefresh }) {
  let language = "en";
  const unknown = { code: "unknown_command", message: "demo" };
  const failed = { code: "source_failed", message: "The source does not answer" };
  const need = (answer) => {
    if (!answer) throw failed;
    return answer;
  };

  async function ask(message) {
    const market = source();
    switch (message.type) {
      case "market_ticker_ultra/instruments":
        return market.payload;
      case "market_ticker_ultra/history":
        return need(market.history(message.instrument, message.range));
      case "market_ticker_ultra/details":
        return need(market.details(message.instrument));
      case "market_ticker_ultra/compare":
        return need(market.compare(message.instruments, message.range));
      case "market_ticker_ultra/performance":
        return need(market.performance(message.group, message.range));
      case "market_ticker_ultra/news": {
        if (market.offline) return { news: [] };
        const lang = message.language || language;
        if (message.group) {
          const all = market.portfolioIds.flatMap((id) =>
            news(id, market.names[id], lang, market.end).slice(0, 2).map((item) => ({ ...item, instrument: id, name: market.names[id] })),
          );
          all.sort((a, b) => (a.published < b.published ? 1 : -1));
          return { news: all };
        }
        return { news: news(message.instrument, market.names[message.instrument] || "", lang, market.end) };
      }
      case "market_ticker_ultra/refresh":
        if (market.offline) throw failed;
        await new Promise((resolve) => setTimeout(resolve, 700));
        if (onRefresh) onRefresh();
        return { fetched_at: new Date().toISOString() };
      case "frontend/get_user_data":
        return { value: null };
      case "frontend/set_user_data":
        return null;
      default:
        throw unknown;
    }
  }

  function hass() {
    const market = source();
    return {
      states: market.states,
      entities: market.entities,
      devices: {},
      areas: {},
      language,
      selectedLanguage: language,
      locale: { language, number_format: "language", time_format: "language", date_format: "language" },
      config: { language, time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone },
      themes: { darkMode: document.documentElement.dataset.theme === "dark" },
      // Not an administrator: the card's own dialogs for adding and
      // changing instruments need Home Assistant behind them.
      user: { id: "demo", name: "Demo", is_admin: false },
      localize: () => "",
      loadBackendTranslation: async () => () => "",
      callService: async () => ({}),
      callApi: async () => {
        throw new Error("demo");
      },
      callWS: ask,
      connection: {
        connected: true,
        subscribeMessage: async () => () => {},
        subscribeEvents: async () => () => {},
        sendMessagePromise: ask,
        addEventListener: () => {},
        removeEventListener: () => {},
      },
    };
  }

  return {
    hass,
    setLanguage(code) {
      language = code;
      pickerLanguage = code;
    },
  };
}
