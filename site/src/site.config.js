// What makes this site the site of one integration. The layouts, the
// stylesheet and the pages' routes are the same in every repository; a new
// integration changes this file, the language files and the content folder.
export const SITE = {
  name: "Market Ticker Ultra",
  domain: "market_ticker_ultra",
  repo: "https://github.com/somansch/market_ticker_ultra",
  marketplace:
    "https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration",
  coffee: "https://buymeacoffee.com/ou4lgpvlju",
  // The page with all of somansch's integrations.
  hub: "https://somansch.github.io/",
  // The landing page's live demo. false: a site without one.
  demo: true,
};

// The documentation's side bar: fixed groups, in this order. A group
// without pages is not shown. Each entry is a file of that name in
// src/content/docs/<language>/; "overview" is the documentation's first page.
export const SIDEBAR = [
  { group: "start", pages: ["overview", "installation", "setup"] },
  { group: "features", pages: ["instruments", "positions", "settings", "data-sources", "currencies", "news"] },
  { group: "entities", pages: ["entities"] },
  { group: "automations", pages: ["price-alerts"] },
  { group: "card", pages: ["card", "card-formats", "card-portfolio", "card-table", "card-details", "card-editor"] },
  { group: "help", pages: ["help"] },
];
