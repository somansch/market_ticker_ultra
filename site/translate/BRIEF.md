# Translation brief: the Market Ticker Ultra website

You translate the website of "Market Ticker Ultra", a Home Assistant
integration with a dashboard card: live quotes for stocks, funds, indices,
currencies and coins, portfolios and watchlists, price alerts and news.

Your language code is given to you as `<code>` (for example `fr`, `pt-BR`,
`zh-Hans`). Everything is under
`C:\Users\backup\Downloads\Claude\market_ticker_ultra`.

## What to read first

1. `site/src/i18n/en.json` - the landing page's texts (the source).
2. `site/src/i18n/de.json` - a finished translation of it: it shows what each
   text means and how short it is meant to be.
3. `site/src/content/docs/en/*.md` - the 18 documentation pages (the source).
4. The integration's own words in your language - these are what the user
   sees in Home Assistant, and the website must name things the same way:
   - `custom_components/market_ticker_ultra/translations/<code>.json` - the
     dialogs: menu entries, setting names, entity names.
   - `tools/i18n/out/<code>.card.json` and `tools/i18n/out/<code>.backend.json`
     (for German: `tools/i18n/src/card.de.json`, `backend.de.json`) - the
     card and its editor as flat JSON, easy to search. Where they differ from
     the block of your language inside `STRINGS` in
     `custom_components/market_ticker_ultra/frontend/market-ticker-ultra-card.js`
     (grep for `    <code>: {` or `    "<code>": {`), the card file wins.
5. `site/translate/ha-words-docs.json` - Home Assistant's own words in your
   language, read from its frontend: Settings, Devices & services, Add
   integration, Add card, Configure, Reconfigure, Repairs, Dashboards,
   Resources, the card dialog's Layout tab, Navigate. Use exactly these.
6. If it exists, `C:\Users\backup\Downloads\Claude\netatmo_weather\site\src\i18n\<code>.json`
   (for pt-BR: `pt.json`, adapt to Brazilian Portuguese) - the same site
   frame for another integration. Reuse its wording for `nav`, `suggest`,
   `foot.more`, `foot.more_text`, `foot.thanks`, `docs.*`, and for the
   playground strings that are the same in English.

## What to write

- `site/src/i18n/<code>.json` - same keys, nesting and order as `en.json`.
  (German: this file exists and is finished. Do not change it.)
- `site/src/content/docs/<code>/<page>.md` - one file per English page, same
  file names (18 files).

Write nothing else. Do not touch any other file, do not run git, do not run
the site's build or dev server (other translators work in the same folder at
the same time). Check your JSON with
`node -e "JSON.parse(require('fs').readFileSync('<path>','utf8'))"`.

## Rules

1. **Translate everything a reader reads**: texts, headings, table cells,
   image alt texts, the front matter's `title` and `description`. Keep the
   front matter keys and the quotes around their values.
2. **Never change**: file names, link targets' page paths, image paths, URLs,
   `code`, YAML and shell blocks (in the YAML example translate only the
   `alias` text), entity ids, attribute and field names, `{name}`-style
   variables, the placeholders `{hub}`, `{settings}`, `{devices_services}`,
   `{add_integration}`, `{add_card}` in the JSON, and `foot.coffee`
   ("Buy me a ☕/🍺" stays as it is in every language).
3. **Names that stay**: Market Ticker Ultra, Home Assistant, Marketplace
   (HACS), Yahoo Finance, Google News, Börse Frankfurt, Xetra, Kraken,
   gold-api.com, TradingView, Elbstream, Sonos, Companion App, Annuals,
   TomTom, S&P 500, Nasdaq Composite, Apple, AAPL and the other example
   search terms, SMA 20, SMA 50, EMA 9, RSI 14. For the European Central
   Bank / ECB, P/E and EPS use what the card says in your language.
4. **The integration's words, verbatim.** Whenever the English text names
   something of the user interface - a menu entry (Add instrument, Add group,
   Change the listing, Add a purchase, Price alerts: recipients ...), a
   setting (Update interval, Base currency, Logos, Sources, News from Google
   News too, Convert to ...), a format (Ticker, Compact row, Carousel,
   Details, Portfolio, Table, Price alerts, Comparison), an editor panel, tab
   or option (Settings, Layout, General, Content, Animation, On click,
   Groups, Instruments, Order, Entries, Rows, Visualization, Ring, Share bar,
   Tiles, Switch button, Lines, Single positions, Hide amounts, Link, Show in
   Details card, Compact, Classic, Automatic, Candlesticks, Line, the ten
   animation effects ...), a key figure (Next earnings, estimated ...) or the
   name of the "⚙ Settings" entry - look the word up in the files of point 4
   above and write it exactly as the integration does. Do not translate such
   a word yourself. If you cannot find one, translate it the way the
   surrounding integration texts would and list it in your report.
5. **Home Assistant's words** come from `ha-words-docs.json` (rule above),
   for example the path "Settings → Devices & Services → Add Integration".
6. **One term for one thing**, the same as the integration uses: instrument,
   listing, portfolio, watchlist, group, position, purchase, sale, price
   alert, limit, key figures, headline, gain, loss, realised gain, share,
   allocation, performance, base currency.
7. **Tone**: address the reader the way the integration's own texts do in
   your language (German: "du"). Plain sentences, no marketing words, nothing
   added and nothing left out. Do not add claims the English does not make.
8. **Links and anchors.** A link such as `(../instruments/#changing-an-instrument)`
   points to a heading on another page. The page path stays; the part after
   `#` must be the slug of **your translated heading**: the heading text in
   lower case, spaces replaced by hyphens, punctuation removed (letters of
   any script, digits, hyphens and underscores stay; several spaces give
   several hyphens). Example: `## Achats et ventes` → `#achats-et-ventes`.
   Exceptions that stay as they are: `#playground` and `#marketplace-hacs`
   (the heading "Marketplace (HACS)" is not translated). The heading
   "Manual" on the installation page is translated, so the link
   `installation/#manual` on the overview page needs your slug.
   Go through every `#` in your files at the end and check each one against
   your own headings.
9. **Markdown stays Markdown**: the same headings levels, tables with the
   same columns, lists, bold, code. Keep " - " as the dash where English has
   it, or use what reads naturally in your language.
10. **The landing page's short pieces** stay short: the six `hero.reasons`
    start with a figure of a few characters ("0 keys", "8 formats", "+ / −",
    "vs. index", "≤ · ≥", "No YAML") - translate the words, keep them that
    short. `suggest.text` says, in your language, "This page is also
    available in <your language's name>."
11. The sentence about the alert texts' defaults ("in English, or in German
    on a German instance") is a fact about the integration: keep it. Quote
    the English default texts as they are.

## Report

End with a short report: the files written (count), every user-interface word
you could not find in the integration's files and how you rendered it, and
anything in the English you found unclear.
