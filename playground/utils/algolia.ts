import { liteClient, type ClientOptions } from "algoliasearch/lite";

const ALGOLIA_APP_ID = "latency";
const ALGOLIA_API_KEY = "6be0576ff61c053d5f9a3225e2a90f76";
const ALGOLIA_DEMO_CDN_PREFIX = "https://cdn-demo.algolia.com/";

export const createAlgoliaClient = (options?: ClientOptions) =>
  liteClient(ALGOLIA_APP_ID, ALGOLIA_API_KEY, options);

export const optimizeHitImage = (src?: string, size = 96): string => {
  if (!src) return "";
  if (!src.startsWith(ALGOLIA_DEMO_CDN_PREFIX)) return src;
  const path = src.slice(ALGOLIA_DEMO_CDN_PREFIX.length);
  return `/_img/${path}?w=${size}&h=${size}`;
};
