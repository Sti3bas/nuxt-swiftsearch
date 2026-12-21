import { brotliCompressSync, constants, gzipSync } from "node:zlib";

const COMPRESSIBLE_CONTENT_TYPE =
  /^(?:text\/|application\/(?:json|javascript|xml|xhtml\+xml|ld\+json)|image\/svg\+xml)/i;
const MIN_COMPRESS_BYTES = 512;

export default defineNitroPlugin((nitroApp) => {
  // Avoid eager modulepreload of lazy route and delayed-hydration chunks on initial paint.
  nitroApp.hooks.hook("render:html", (html) => {
    html.head = html.head.map((chunk) =>
      chunk.replace(/<link\b[^>]*\brel="modulepreload"[^>]*>/g, ""),
    );
  });

  nitroApp.hooks.hook("render:response", (response, { event }) => {
    if (!response.body || typeof response.body !== "string") return;
    if (response.headers["content-encoding"] || response.headers["Content-Encoding"]) return;

    const contentType = String(
      response.headers["content-type"] ?? response.headers["Content-Type"] ?? "",
    );
    if (!COMPRESSIBLE_CONTENT_TYPE.test(contentType)) return;

    const raw = Buffer.from(response.body, "utf8");
    if (raw.byteLength < MIN_COMPRESS_BYTES) return;

    const acceptEncoding = String(getRequestHeader(event, "accept-encoding") ?? "");
    const appendVary = () => {
      const existing = String(response.headers.vary ?? response.headers.Vary ?? "");
      if (!existing) {
        response.headers.vary = "Accept-Encoding";
      } else if (!existing.toLowerCase().includes("accept-encoding")) {
        response.headers.vary = `${existing}, Accept-Encoding`;
      }
    };

    if (/\bbr\b/i.test(acceptEncoding)) {
      const compressed = brotliCompressSync(raw, {
        params: { [constants.BROTLI_PARAM_QUALITY]: 4 },
      });
      response.body = compressed;
      response.headers["content-encoding"] = "br";
      response.headers["content-length"] = String(compressed.byteLength);
      appendVary();
      return;
    }

    if (/\bgzip\b/i.test(acceptEncoding)) {
      const compressed = gzipSync(raw, { level: 6 });
      response.body = compressed;
      response.headers["content-encoding"] = "gzip";
      response.headers["content-length"] = String(compressed.byteLength);
      appendVary();
    }
  });
});
