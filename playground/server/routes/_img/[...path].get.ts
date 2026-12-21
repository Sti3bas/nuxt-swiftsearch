import sharp from "sharp";

const UPSTREAM_ORIGIN = "https://cdn-demo.algolia.com";
const SAFE_PATH = /^[a-zA-Z0-9/_-]+\.(?:jpe?g|png|webp|gif)$/i;
const MAX_CACHE_ENTRIES = 256;

const imageCache = new Map<string, Buffer>();
const inflight = new Map<string, Promise<Buffer>>();

function clampSize(value: unknown, fallback: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(16, Math.min(512, Math.round(parsed)));
}

async function fetchAndOptimize(path: string, width: number, height: number): Promise<Buffer> {
  const upstream = await fetch(`${UPSTREAM_ORIGIN}/${path}`);
  if (!upstream.ok) {
    throw createError({
      statusCode: upstream.status === 404 ? 404 : 502,
      statusMessage: "Upstream image unavailable",
    });
  }
  const input = Buffer.from(await upstream.arrayBuffer());
  return sharp(input, { failOn: "none" })
    .resize(width, height, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 4 })
    .toBuffer();
}

export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, "path") ?? "";
  if (!path || path.includes("..") || !SAFE_PATH.test(path)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid image path" });
  }

  const query = getQuery(event);
  const width = clampSize(query.w, 96);
  const height = clampSize(query.h, 96);
  const cacheKey = `${path}:${width}x${height}`;

  let output = imageCache.get(cacheKey);
  if (!output) {
    let pending = inflight.get(cacheKey);
    if (!pending) {
      pending = fetchAndOptimize(path, width, height);
      inflight.set(cacheKey, pending);
    }
    try {
      output = await pending;
      if (imageCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = imageCache.keys().next().value;
        if (oldestKey) imageCache.delete(oldestKey);
      }
      imageCache.set(cacheKey, output);
    } finally {
      inflight.delete(cacheKey);
    }
  }

  setHeader(event, "Content-Type", "image/webp");
  setHeader(event, "Cache-Control", "public, max-age=31536000, immutable");
  return output;
});
