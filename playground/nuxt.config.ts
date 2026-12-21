import { fileURLToPath } from "node:url";

const localPublicDir = fileURLToPath(new URL("./public", import.meta.url));

export default defineNuxtConfig({
  modules: ["../src/module", "@nuxt/image"],
  swiftsearch: {
    childWidgetDiscovery: true,
  },
  css: ["~/assets/css/algolia.css"],
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      title: "Nuxt SwiftSearch Playground",
      meta: [
        {
          name: "description",
          content:
            "Interactive Nuxt SwiftSearch playground demonstrating Algolia InstantSearch widgets, faceted search, URL routing, and multi-index isolation.",
        },
      ],
    },
  },
  image: {
    domains: ["cdn-demo.algolia.com"],
    ipx: {
      maxAge: 60 * 60 * 24 * 365,
    },
  },
  devtools: { enabled: true },
  experimental: {
    componentIslands: true,
  },
  routeRules: {
    "/_nuxt/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
    "/fonts/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
    "/_ipx/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
  },
  nitro: {
    compressPublicAssets: {
      gzip: true,
      brotli: true,
    },
    publicAssets: [
      {
        dir: localPublicDir,
        maxAge: 60 * 60 * 24 * 365,
      },
    ],
  },
  compatibilityDate: "2025-09-26",
});
