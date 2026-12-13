import { defineConfig } from "astro/config";

// GitHub Pages serves a project site below /<repository>/.
export default defineConfig({
  site: "https://somansch.github.io",
  base: "/market_ticker_ultra",
  trailingSlash: "always",
  // Astro's own toolbar of the development server; never part of the built site.
  devToolbar: { enabled: false },
  // English at the root, every other language below its code.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "de", "fr", "nl", "pl", "es", "it", "pt-BR", "ru", "sv", "zh-Hans", "cs", "nb", "da", "tr", "sk", "lt", "fi", "ja"],
    routing: { prefixDefaultLocale: false },
  },
});
