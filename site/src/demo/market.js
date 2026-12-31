// A made-up market, in the shape the integration hands its card: a
// portfolio and a watchlist of instruments, their sensors, price series
// that end on the present moment, a few figures per company and some
// headlines. Every company, fund and index here is invented.

export const SCENARIOS = ["open", "closed", "silent"];
export const MARKET_DEFAULTS = { scenario: "open", mood: 0.4 };

export const PORTFOLIO = "demo-portfolio";
export const WATCHLIST = "demo-watchlist";

const DOMAIN = "market_ticker_ultra";
const ZONE = "Europe/Berlin";
const DAY = 86400000;
// The venue's regular session, in minutes of its day.
const OPEN = 9 * 60;
const CLOSE = 17 * 60 + 30;
const USD_EUR = 0.92;

// ------------------------------------------------------------ the clock

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: ZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  weekday: "short",
});

function berlin(ms) {
  const parts = {};
  for (const part of clock.formatToParts(new Date(ms))) parts[part.type] = part.value;
  return {
    y: Number(parts.year),
    m: Number(parts.month),
    d: Number(parts.day),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    weekend: parts.weekday === "Sat" || parts.weekday === "Sun",
  };
}

// A time on the venue's clock as a moment.
function moment(day, minutes) {
  const guess = Date.UTC(day.y, day.m - 1, day.d, 0, minutes);
  const read = berlin(guess);
  return guess - (Date.UTC(read.y, read.m - 1, read.d, 0, read.minutes) - guess);
}

// The trading days up to the present one, oldest first, the moment the
// series end on - now inside the session, else the last close - and
// whether the venue is trading right now.
function calendar(count) {
  const now = Date.now();
  let at = berlin(now);
  let end = now;
  let trading = true;
  let noon = moment(at, 12 * 60);
  if (at.weekend || at.minutes < OPEN) {
    do {
      noon -= DAY;
      at = berlin(noon);
    } while (at.weekend);
    end = moment(at, CLOSE);
    trading = false;
  } else if (at.minutes >= CLOSE) {
    end = moment(at, CLOSE);
    trading = false;
  }
  const days = [];
  for (let cursor = noon; days.length < count; cursor -= DAY) {
    const day = berlin(cursor);
    if (!day.weekend) days.unshift({ y: day.y, m: day.m, d: day.d });
  }
  return { days, end, trading };
}

// Whether the demo's exchange is in session right now.
export function tradingNow() {
  return calendar(1).trading;
}

// ------------------------------------------------------------ the instruments

const svg = (body, color) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${color}"/>${body}</svg>`,
  )}`;
const W = 'fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';

// id, name, symbol, kind, currency, exchange, group, yesterday's close, the
// day's own move, yearly drift and daily swing of its curve, its colour and
// its mark, and what was bought and sold of it: [trading days ago,
// quantity, fees].
const INSTRUMENTS = [
  ["nordwind", "Nordwind Energie", "NWE.DE", "EQUITY", "EUR", "Xetra", PORTFOLIO, 86.9, 0.006, 0.3, 0.016, "#0f6e8c",
    `<path ${W} d="M32 34V54M32 34 18 14M32 34l20-8M32 34 22 50"/>`, [[410, 30, 4.9], [120, 20, 4.9], [31, -10, 4.9]]],
  ["helix", "Helix Robotics", "HLXR", "EQUITY", "USD", "NasdaqGS", PORTFOLIO, 409.6, 0.011, 0.22, 0.019, "#5b3fd1",
    `<path ${W} d="M20 12c0 14 24 12 24 20S20 38 20 52M44 12c0 14-24 12-24 20s24 6 24 20"/>`, [[300, 8, 1], [8, 4, 1]]],
  ["alpenquell", "Alpenquell Getränke", "AQG.DE", "EQUITY", "EUR", "Xetra", PORTFOLIO, 34.3, -0.009, -0.11, 0.011, "#2a8f5c",
    `<path ${W} d="M10 46 24 24l8 10 8-16 14 28z"/>`, [[520, 75, 4.9], [19, -20, 4.9]]],
  ["meridian", "Meridian Pharma", "MRDN", "EQUITY", "USD", "NYSE", PORTFOLIO, 155.1, 0.003, 0.17, 0.013, "#c2410c",
    `<circle ${W} cx="32" cy="32" r="18"/><path ${W} d="M32 14v36"/>`, [[240, 18, 1]]],
  ["globus-world", "Globus World Equity (Acc)", "GWEQ.DE", "ETF", "EUR", "Xetra", PORTFOLIO, 96.2, 0.002, 0.13, 0.008, "#1d4ed8",
    `<circle ${W} cx="32" cy="32" r="19"/><path ${W} d="M13 32h38M32 13c-10 10-10 28 0 38M32 13c10 10 10 28 0 38"/>`,
    [[600, 90, 0], [380, 60, 0], [150, 60, 0]]],
  ["terra", "Terra Clean Energy (Acc)", "TCLN.DE", "ETF", "EUR", "Xetra", PORTFOLIO, 12.9, -0.006, -0.09, 0.015, "#4d7c0f",
    `<path ${W} d="M34 10 18 36h14l-4 18 18-28H32z"/>`, [[330, 150, 0]]],
  ["polaris", "Polaris Semiconductors", "PLRS", "EQUITY", "USD", "NasdaqGS", WATCHLIST, 264.8, 0.014, 0.41, 0.022, "#111827",
    `<path ${W} d="M32 10v44M10 32h44M17 17l30 30M47 17 17 47"/>`, null],
  ["baltic", "Baltic Shipping", "BLTS.DE", "EQUITY", "EUR", "Xetra", WATCHLIST, 19.95, -0.007, 0.04, 0.014, "#1e3a8a",
    `<path ${W} d="M10 40h44l-6 12H16zM32 12v28M32 16l14 20H32"/>`, null],
  ["orion", "Orion Aerospace", "ORAS", "EQUITY", "USD", "NYSE", WATCHLIST, 143.2, 0.003, 0.19, 0.015, "#7c2d12",
    `<circle cx="20" cy="40" r="4" fill="#fff"/><circle cx="32" cy="24" r="4" fill="#fff"/><circle cx="46" cy="34" r="4" fill="#fff"/><path ${W} stroke-width="2.5" d="M20 40 32 24l14 10"/>`, null],
  ["nordstern", "Nordstern 50", "^NST50", "INDEX", "EUR", "Demo", WATCHLIST, 18420.5, 0.001, 0.09, 0.007, "#334155",
    `<path ${W} d="M32 10l6 16h16l-13 10 5 16-14-10-14 10 5-16L10 26h16z"/>`, null],
].map(([id, name, symbol, type, currency, exchange, group, close, move, drift, swing, color, mark, lots]) => ({
  id, name, symbol, type, currency, exchange, group, close, move, drift, swing, color, logo: svg(mark, color), lots,
}));

const BENCHMARK = "nordstern";
const ALERTS = { polaris: [246, 286], nordwind: [80, 96], baltic: [null, 22] };

// What the companies are worth and earn - a fund and an index have none.
const FACTS = {
  nordwind: [14.2e9, 18.4, 4.74, 1],
  helix: [61.8e9, 34.9, 11.82, 3],
  alpenquell: [2.1e9, 15.2, 2.24, 5],
  meridian: [38.5e9, 21.6, 7.21, 2],
  polaris: [212.4e9, 41.3, 6.52, 4],
  baltic: [0.9e9, 9.8, 2.01, 6],
  orion: [27.3e9, 24.7, 5.83, 7],
};

// The same "random" numbers on every visit.
function noise(seed) {
  let state = 0;
  for (let i = 0; i < seed.length; i += 1) state = (state * 31 + seed.charCodeAt(i)) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296 - 0.5;
  };
}

const round = (value, digits = 2) => Math.round(value * 10 ** digits) / 10 ** digits;
const pad = (value) => String(value).padStart(2, "0");
const dayText = (day) => `${day.y}-${pad(day.m)}-${pad(day.d)}`;
const slug = (text) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

// Daily closes up to yesterday's, walked back from it.
function closes(item, count) {
  const random = noise(item.id);
  const out = new Array(count);
  out[count - 1] = item.close;
  for (let i = count - 1; i > 0; i -= 1) {
    const change = item.drift / 252 + item.swing * (random() + random());
    out[i - 1] = out[i] / (1 + change);
  }
  return out;
}

// The way from one close to the next figure, in steps: mostly straight,
// with a wobble that is gone at both ends.
function path(from, to, steps, seed, swing) {
  const random = noise(seed);
  const out = [];
  let wobble = 0;
  for (let k = 1; k <= steps; k += 1) {
    wobble = wobble * 0.86 + random() * swing * from * 0.35;
    const share = k / steps;
    out.push(from + (to - from) * share + wobble * Math.sin(Math.PI * share));
  }
  out[out.length - 1] = to;
  return out;
}

const COUNT = 1300; // trading days of history, about five years
// How many trading days each range reaches back, and its bars.
const RANGES = {
  "1mo": [22, 1, "1d"],
  "3mo": [65, 1, "1d"],
  "6mo": [128, 1, "1d"],
  "1y": [254, 5, "1wk"],
  "5y": [COUNT - 1, 5, "1wk"],
  max: [COUNT - 1, 21, "1mo"],
};

// ------------------------------------------------------------ the market

export function buildMarket(settings) {
  const { days, end, trading } = calendar(COUNT);
  const today = days[COUNT - 1];
  const mood = settings.mood / 100;
  // The sources do not answer: every instrument keeps its last quote, and
  // nothing new can be fetched.
  const offline = settings.scenario === "silent";
  const open = settings.scenario !== "closed";
  // When the quotes are from: the last close, or now where the demo is told
  // the exchange is open outside its hours.
  const fresh = open && !trading ? Date.now() : end;
  const quoted = offline ? fresh - 3 * 3600000 : fresh;
  const digitsOf = (item) => (item.type === "INDEX" ? 2 : item.close < 50 ? 3 : 2);

  const book = INSTRUMENTS.map((item) => {
    // index i: the close of days[i]; the last one is the present price.
    const history = closes(item, COUNT - 1);
    const digits = digitsOf(item);
    const price = round(item.close * (1 + item.move + mood), digits);
    history.push(price);
    // Today's bars, five minutes each, up to the series' end.
    const sessionStart = moment(today, OPEN);
    const steps = Math.max(1, Math.round((end - sessionStart) / 300000));
    const intraday = path(item.close * (1 + item.move * 0.3), price, steps, `${item.id}-today`, item.swing);
    return { ...item, history, price, digits, intraday, sessionStart };
  });
  const byId = Object.fromEntries(book.map((item) => [item.id, item]));

  // ---------------------------------------------------------- positions

  const ledgerOf = (item) => {
    if (!item.lots) return { trades: null, position: null, ledger: null };
    let quantity = 0;
    let cost = 0;
    let realized = 0;
    let fees = 0;
    const trades = item.lots.map(([daysAgo, amount, fee], index) => {
      const at = COUNT - 1 - daysAgo;
      const price = round(item.history[at], item.digits);
      const trade = { index, date: dayText(days[at]), quantity: amount, price };
      fees += fee;
      if (amount > 0) {
        quantity += amount;
        cost += amount * price;
      } else {
        const sold = Math.min(-amount, quantity);
        const average = cost / quantity;
        trade.realized = round(sold * (price - average), 6);
        realized += trade.realized;
        cost -= sold * average;
        quantity -= sold;
      }
      return trade;
    });
    return {
      trades,
      position: { quantity, cost: round(cost, 4) },
      ledger: realized || fees ? { realized: round(realized), fees: round(fees), taxes: 0 } : null,
    };
  };

  const entityOf = (item) => `sensor.${slug(item.name)}_price`;
  const LAST_UPDATE = "sensor.market_ticker_ultra_last_update";

  const instruments = book.map((item) => ({
    id: item.id,
    entity_id: entityOf(item),
    name: item.name,
    group: item.group,
    color: item.color,
    alert_below: ALERTS[item.id] ? ALERTS[item.id][0] : null,
    alert_above: ALERTS[item.id] ? ALERTS[item.id][1] : null,
    base_rate: item.currency === "USD" ? USD_EUR : 1,
    ...ledgerOf(item),
    symbol: item.symbol,
    isin: null,
    type: item.type,
    currency: item.currency,
    exchange: item.exchange,
    precision: item.digits,
    logo: item.logo,
    tradingview: null,
    logo_own: true,
  }));

  const payload = {
    instruments,
    groups: [
      { id: PORTFOLIO, name: "Portfolio", kind: "portfolio" },
      { id: WATCHLIST, name: "Watchlist", kind: "watchlist" },
    ],
    base_currency: "EUR",
    logo_attribution: null,
    logo_renew: 43200,
  };

  // ---------------------------------------------------------- sensors

  const states = {};
  const entities = {};
  const stamp = new Date(quoted).toISOString();
  for (const item of book) {
    const id = entityOf(item);
    const year = item.history.slice(-254);
    const day = [item.close, ...item.intraday];
    const change = item.price - item.close;
    entities[id] = { entity_id: id, platform: DOMAIN, translation_key: "price", device_id: `demo-${item.id}` };
    states[id] = {
      entity_id: id,
      state: String(item.price),
      last_changed: stamp,
      last_updated: stamp,
      attributes: {
            friendly_name: item.name,
            unit_of_measurement: item.type === "INDEX" ? undefined : item.currency,
            symbol: item.symbol,
            source: "yahoo",
            change: round(change, item.digits),
            change_percent: round((change / item.close) * 100, 2),
            previous_close: round(item.close, item.digits),
            day_low: round(Math.min(...day), item.digits),
            day_high: round(Math.max(...day), item.digits),
            fifty_two_week_low: round(Math.min(...year), item.digits),
            fifty_two_week_high: round(Math.max(...year), item.digits),
            volume: item.type === "INDEX" ? null : Math.round(180000 + Math.abs(noise(`${item.id}-vol`)()) * 2400000),
            market_state: open ? "open" : "closed",
            quote_time: stamp,
            trend: change >= 0 ? "up" : "down",
            trend_change: round(item.intraday[item.intraday.length - 1] - (item.intraday[item.intraday.length - 2] || item.close), item.digits),
            exchange: item.exchange,
            instrument_type: item.type,
            instrument_name: item.name,
        },
    };
  }
  entities[LAST_UPDATE] = { entity_id: LAST_UPDATE, platform: DOMAIN, translation_key: "last_update", device_id: "demo-settings" };
  states[LAST_UPDATE] = { entity_id: LAST_UPDATE, state: new Date(offline ? quoted : Date.now() - 120000).toISOString(), attributes: {} };

  // ---------------------------------------------------------- price series

  // A bar around a close: where it opened, and how far it reached.
  const bar = (random, before, close, swing) => {
    const openAt = before + (close - before) * (0.2 + random() * 0.4);
    const reach = Math.abs(close - openAt) + close * swing * (0.25 + Math.abs(random()));
    return [openAt, Math.max(openAt, close) + reach * 0.4, Math.min(openAt, close) - reach * 0.4];
  };

  function series(item, stamps, values, before, range, interval, session) {
    const random = noise(`${item.id}-${range}`);
    const openAt = [];
    const high = [];
    const low = [];
    const volume = [];
    values.forEach((close, i) => {
      const [o, h, l] = bar(random, i ? values[i - 1] : before, close, item.swing * (interval.endsWith("m") ? 0.12 : 0.6));
      openAt.push(round(o, 4));
      high.push(round(h, 4));
      low.push(round(l, 4));
      volume.push(item.type === "INDEX" ? null : Math.round((40000 + Math.abs(random()) * 260000) * (interval.endsWith("m") ? 0.05 : 1)));
    });
    return {
      range,
      interval,
      currency: item.currency,
      previous_close: round(before, 6),
      timestamps: stamps.map((ms) => Math.round(ms / 1000)),
      open: openAt,
      high,
      low,
      close: values.map((value) => round(value, 4)),
      volume,
      session: session ? { start: Math.round(session[0] / 1000), end: Math.round(session[1] / 1000) } : null,
      warmup: 0,
    };
  }

  function history(id, range) {
    const item = byId[id];
    if (!item || offline) return null;
    if (range === "1d") {
      const stamps = item.intraday.map((_, i) => item.sessionStart + (i + 1) * 300000);
      return series(item, stamps, item.intraday, item.close, range, "5m", [item.sessionStart, moment(today, CLOSE)]);
    }
    if (range === "5d") {
      const stamps = [];
      const values = [];
      const perDay = Math.round((CLOSE - OPEN) / 30);
      for (let back = 4; back >= 0; back -= 1) {
        const at = COUNT - 1 - back;
        const start = moment(days[at], OPEN);
        const limit = back ? perDay : Math.max(1, Math.min(perDay, Math.round((end - start) / 1800000)));
        const way = path(item.history[at - 1], item.history[at], limit, `${item.id}-5d-${back}`, item.swing);
        way.forEach((value, k) => {
          stamps.push(start + (k + 1) * 1800000);
          values.push(value);
        });
      }
      return series(item, stamps, values, item.history[COUNT - 6], range, "30m", null);
    }
    const [reach, step, interval] = RANGES[range] || RANGES["1y"];
    const stamps = [];
    const values = [];
    for (let at = COUNT - 1; at >= COUNT - 1 - reach && at >= 0; at -= step) {
      stamps.unshift(at === COUNT - 1 ? end : moment(days[at], CLOSE));
      values.unshift(item.history[at]);
    }
    const first = Math.max(0, COUNT - 1 - reach - step);
    return series(item, stamps, values, item.history[first], range, interval, null);
  }

  // ---------------------------------------------------------- over time

  // The moments of a range, as the integration writes them, and for each
  // the index of the daily close it stands on - or the bar within a day.
  function timeline(range) {
    if (range === "1d") {
      const anyone = book[0];
      return anyone.intraday.map((_, i) => ({ text: new Date(anyone.sessionStart + (i + 1) * 300000).toISOString().slice(0, 16), bar: i }));
    }
    const reach = range === "5d" ? 5 : (RANGES[range] || RANGES["1y"])[0];
    const out = [];
    for (let at = Math.max(1, COUNT - 1 - reach); at <= COUNT - 1; at += 1) out.push({ text: dayText(days[at]), at });
    return out;
  }
  const priceAt = (item, moment_) => ("bar" in moment_ ? item.intraday[moment_.bar] : item.history[moment_.at]);
  const startOf = (item, range, moments) => ("bar" in moments[0] ? item.close : item.history[moments[0].at - 1]);

  function compare(ids, range) {
    if (offline) return null;
    const moments = timeline(range);
    const positions = ids
      .map((id) => byId[id])
      .filter(Boolean)
      .map((item) => {
        const from = startOf(item, range, moments);
        const line = moments.map((m) => round((priceAt(item, m) / from - 1) * 100, 3));
        return { id: item.id, series: line, return: round(line[line.length - 1], 2) };
      });
    return { range, days: moments.map((m) => m.text), positions, left_out: [] };
  }

  function performance(group, range) {
    if (offline || group !== PORTFOLIO) return null;
    const moments = timeline(range);
    const held = instruments.filter((entry) => entry.group === PORTFOLIO && entry.position && entry.position.quantity > 0);
    const rate = (entry) => entry.base_rate;
    const worthAt = (m) => held.reduce((sum, entry) => sum + entry.position.quantity * priceAt(byId[entry.id], m) * rate(entry), 0);
    const worthFrom = held.reduce((sum, entry) => sum + entry.position.quantity * startOf(byId[entry.id], range, moments) * rate(entry), 0);
    const portfolio = moments.map((m) => round((worthAt(m) / worthFrom - 1) * 100, 3));
    const positions = held.map((entry) => {
      const item = byId[entry.id];
      const from = startOf(item, range, moments);
      const line = moments.map((m) => round((priceAt(item, m) / from - 1) * 100, 3));
      // The demo holds what it holds all along: its gain in money is the
      // change of its worth.
      const gains = moments.map((m) => round(entry.position.quantity * rate(entry) * (priceAt(item, m) - from), 2));
      return {
        id: entry.id,
        name: entry.name,
        series: line,
        return: round(line[line.length - 1], 2),
        gain_series: gains,
        gain: gains[gains.length - 1],
      };
    });
    const gained = moments.map((m) => round(worthAt(m) - worthFrom, 2));
    const index = byId[BENCHMARK];
    const indexFrom = startOf(index, range, moments);
    const benchmark = moments.map((m) => round((priceAt(index, m) / indexFrom - 1) * 100, 3));
    return {
      range,
      currency: "EUR",
      days: moments.map((m) => m.text),
      portfolio,
      positions,
      benchmark,
      benchmark_symbol: index.symbol,
      benchmark_name: index.name,
      return: round(portfolio[portfolio.length - 1], 2),
      portfolio_gain: gained,
      gain: gained[gained.length - 1],
      benchmark_return: round(benchmark[benchmark.length - 1], 2),
      left_out: [],
    };
  }

  // ---------------------------------------------------------- the rest

  function details(id) {
    const item = byId[id];
    if (!item || offline) return null;
    const facts = FACTS[id];
    const due = facts ? days[COUNT - 1] : null;
    let earnings = null;
    if (due) {
      const at = new Date(Date.UTC(due.y, due.m - 1, due.d) + (facts[3] * 9 + 6) * DAY);
      earnings = at.toISOString().slice(0, 10);
    }
    return {
      market_cap: facts ? facts[0] : null,
      pe: facts ? facts[1] : null,
      eps: facts ? facts[2] : null,
      average_volume: item.type === "INDEX" ? null : Math.round(220000 + Math.abs(noise(`${id}-avg`)()) * 1900000),
      as_of: facts ? dayText(days[COUNT - 2]) : null,
      earnings_date: earnings,
      earnings_date_end: null,
      earnings_estimate: !!earnings,
    };
  }

  return {
    payload,
    states,
    entities,
    end,
    offline,
    history,
    compare,
    performance,
    details,
    names: Object.fromEntries(book.map((item) => [item.id, item.name])),
    portfolioIds: book.filter((item) => item.group === PORTFOLIO).map((item) => item.id),
  };
}

// ------------------------------------------------------------ headlines

const HEADLINES = {
  en: [
    "{name} raises its outlook for the year",
    "Analysts lift their targets for {name}",
    "{name} opens a second site",
    "What the quarter's figures say about {name}",
    "{name} names a new head of finance",
  ],
  de: [
    "{name} hebt die Prognose für das Jahr an",
    "Analysten erhöhen ihre Kursziele für {name}",
    "{name} eröffnet einen zweiten Standort",
    "Was die Quartalszahlen über {name} sagen",
    "{name} beruft neue Finanzchefin",
  ],
};
const PAPERS = ["Demo Wire", "Market Courier", "The Ledger Post"];

// The newest headlines about one instrument - invented, like the companies.
export function newsFor(id, name, language, end) {
  const lines = HEADLINES[String(language || "en").slice(0, 2)] || HEADLINES.en;
  const random = noise(`${id}-news`);
  return lines.slice(0, 4).map((line, i) => ({
    title: line.replace("{name}", name),
    url: "https://example.com/",
    source: PAPERS[(i + id.length) % PAPERS.length],
    published: new Date(end - (i * 7 + 1 + Math.abs(random()) * 5) * 3600000).toISOString(),
  }));
}
