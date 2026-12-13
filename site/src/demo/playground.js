// Wires the page to the card: the card's own editor writes its settings,
// the market tab writes what the made-up market does, the card redraws,
// and the YAML shows what the dashboard would store.
import { defineElements, createBackend, setIconsUrl } from "./hass.js";
import { buildMarket, newsFor, tradingNow, MARKET_DEFAULTS, PORTFOLIO, WATCHLIST } from "./market.js";
import WORDS from "./card-words.json";

const TAG = "market-ticker-ultra-card";
const TYPE = `custom:${TAG}`;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// The page's words for this language, and the language Home Assistant
// speaks - the page's own to begin with.
const TEXT = JSON.parse($("#i18n").textContent);
let haLanguage = document.documentElement.lang || "en";

// A format to start from: the card's settings for it, and the card's own
// name for it.
const PRESETS = {
  ticker: [{}, "formatTicker"],
  line: [{ layout: "line" }, "formatLine"],
  carousel: [{ layout: "carousel" }, "formatCarousel"],
  table: [{ layout: "table" }, "formatTable"],
  allocation: [{ layout: "allocation", group: PORTFOLIO }, "formatAlloc"],
  alerts: [{ layout: "alerts" }, "formatAlerts"],
  compare: [{ layout: "compare", group: WATCHLIST }, "formatCompare"],
  detail: [{ layout: "detail" }, "formatDetail"],
};

// The page opens on the market as the clock has it.
const settings = { ...MARKET_DEFAULTS, scenario: tradingNow() ? "open" : "closed" };
let market = buildMarket(settings);
// As the editor hands it over: changes only.
let config = { type: TYPE };
let card = null;
let editor = null;

const backend = createBackend({ source: () => market, news: newsFor, onRefresh: () => refresh() });

function refresh() {
  market = buildMarket(settings);
  if (card) card.hass = backend.hass();
}

// ------------------------------------------------------------ the settings

function applyConfig(next, fromEditor) {
  config = { type: TYPE, ...next };
  if (card) card.setConfig(config);
  // Home Assistant hands every change back to the editor; so does the page.
  if (editor && !fromEditor) editor.setConfig(config);
  $("#yaml").textContent = toYaml(config);
  const layout = config.layout || "ticker";
  for (const input of $$("[data-preset]")) input.checked = input.value === layout;
}

function yamlValue(value, indent) {
  if (Array.isArray(value)) {
    if (!value.length) return " []";
    return value
      .map((item) =>
        item && typeof item === "object"
          ? `\n${indent}-${yamlValue(item, `${indent}  `).replace(/^\n\s*/, " ")}`
          : `\n${indent}- ${yamlScalar(item)}`,
      )
      .join("");
  }
  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([key, item]) => `\n${indent}${key}:${yamlValue(item, `${indent}  `)}`)
      .join("");
  }
  return ` ${yamlScalar(value)}`;
}

function yamlScalar(value) {
  if (typeof value !== "string") return String(value);
  const plain = /^[A-Za-z_/][\w ./:-]*$/.test(value) && !/^(true|false|null|yes|no|on|off)$/i.test(value) && !/: |\s$/.test(value);
  return plain ? value : JSON.stringify(value);
}

function toYaml(value) {
  return Object.entries(value)
    .filter(([, item]) => item !== undefined)
    .map(([key, item]) => `${key}:${yamlValue(item, "  ")}`)
    .join("\n");
}

// ------------------------------------------------------------ the editor

async function mountEditor() {
  const mount = $("[data-editor]");
  const Card = customElements.get(TAG);
  if (!mount || !Card.getConfigElement) return;
  // An editor writes its words once, when it is built - in Home Assistant
  // it is built anew every time the dialog opens. A new language builds a
  // new one here, open where the old one was.
  const before = editor;
  const next = await Card.getConfigElement();
  if (before) {
    next._openSuper = before._openSuper;
    next._activeTabs = before._activeTabs;
  }
  // In Home Assistant an upload goes to its image store. Here the picture
  // stays in the browser.
  next._uploadBackground = (setImage) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (file) setImage(URL.createObjectURL(file));
    });
    input.click();
  };
  next.hass = backend.hass();
  next.setConfig(config);
  next.addEventListener("config-changed", (event) => {
    event.stopPropagation();
    applyConfig(event.detail.config, true);
    next.setConfig(config);
  });
  editor = next;
  mount.replaceChildren(editor);
}

// The formats by the names the card gives them in Home Assistant's language.
function namePresets() {
  const words = WORDS[haLanguage] || WORDS.en;
  for (const label of $$("[data-preset-name]")) {
    const key = PRESETS[label.dataset.presetName][1];
    label.textContent = words[key] || WORDS.en[key];
  }
}

// ------------------------------------------------------------ the market

function syncMarket() {
  for (const input of $$("[data-market]")) {
    const key = input.dataset.market;
    if (input.type === "radio") input.checked = input.value === String(settings[key]);
    else input.value = settings[key];
  }
  const mood = new Intl.NumberFormat(document.documentElement.lang, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
  }).format(settings.mood);
  $('[data-market-output="mood"]').textContent = `${mood} %`;
  $("#scenario-hint").textContent = TEXT.hints[settings.scenario] || "";
}

// ------------------------------------------------------------ the page

async function start() {
  backend.setLanguage(haLanguage);
  const base = document.documentElement.dataset.base;
  setIconsUrl(`${base}card/mdi-all.json`);
  defineElements();
  await import(/* @vite-ignore */ `${base}card/market-ticker-ultra-card.js`);
  await customElements.whenDefined(TAG);

  card = document.createElement(TAG);
  card.setConfig(config);
  card.hass = backend.hass();
  $("[data-card]").replaceChildren(card);
  await mountEditor();
  namePresets();

  document.addEventListener("input", (event) => {
    const input = event.target;
    if (!input.dataset) return;
    if ("preset" in input.dataset) {
      if (input.checked) applyConfig(PRESETS[input.value][0]);
      return;
    }
    if (!input.dataset.market) return;
    if (input.type === "radio" && !input.checked) return;
    const key = input.dataset.market;
    settings[key] = input.type === "range" ? Number(input.value) : input.value;
    syncMarket();
    refresh();
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.tab) {
      $$("[data-tab]").forEach((item) => item.setAttribute("aria-selected", String(item === button)));
      $$("[data-panel]").forEach((panel) => (panel.hidden = panel.dataset.panel !== button.dataset.tab));
    } else if (button.id === "reset") {
      applyConfig({});
    } else if (button.id === "copy") {
      const done = () => {
        button.textContent = TEXT.copied;
        setTimeout(() => (button.textContent = TEXT.copy), 1600);
      };
      navigator.clipboard.writeText($("#yaml").textContent).then(done, () => {
        const range = document.createRange();
        range.selectNodeContents($("#yaml"));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
      });
    }
  });

  // The card reads light and dark from the page.
  document.addEventListener("themechange", () => {
    refresh();
    if (editor) editor.hass = backend.hass();
  });

  $("#language").addEventListener("change", async (event) => {
    haLanguage = event.target.value;
    backend.setLanguage(haLanguage);
    refresh();
    namePresets();
    await mountEditor();
  });

  syncMarket();
  applyConfig({});
  document.documentElement.classList.add("is-ready");
}

start();
