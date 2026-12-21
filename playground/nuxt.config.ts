import { fileURLToPath } from "node:url";

const localPublicDir = fileURLToPath(new URL("./public", import.meta.url));

export default defineNuxtConfig({
  modules: ["../src/module", "@nuxt/image"],
  swiftsearch: {
    childWidgetDiscovery: true,
  },
  features: {
    inlineStyles: true,
  },
  hooks: {
    "build:manifest"(manifest) {
      for (const item of Object.values(manifest)) {
        if (!item.isEntry) {
          item.preload = false;
          item.prefetch = false;
        }
      }
    },
  },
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
      link: [
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/open-sans-latin.woff2",
          crossorigin: "anonymous",
        },
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/hind-400.woff2",
          crossorigin: "anonymous",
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
  vite: {
    build: {
      target: "es2022",
    },
  },
  experimental: {
    componentIslands: true,
    defaults: {
      nuxtLink: {
        prefetchOn: {
          visibility: false,
          interaction: true,
        },
      },
    },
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
