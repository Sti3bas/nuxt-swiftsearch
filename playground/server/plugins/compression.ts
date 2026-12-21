import { brotliCompressSync, constants, gzipSync } from "node:zlib";

// Compress dynamic SSR HTML responses with Brotli/Gzip when accepted by the client.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("beforeResponse", (event) => {
    if (event.path.startsWith("/_ipx/")) {
      setResponseHeader(event, "cache-control", "public, max-age=31536000, immutable");
    }
  });

  nitroApp.hooks.hook("render:response", (response, { event }) => {
    if (typeof response.body !== "string" || response.body.length < 1024) {
      return;
    }

    const headers = response.headers as Record<string, string | number | string[] | undefined>;
    if (headers["content-encoding"] || headers["Content-Encoding"]) {
      return;
    }

    const acceptEncoding = getHeader(event, "accept-encoding") || "";
    if (acceptEncoding.includes("br")) {
      const compressed = brotliCompressSync(Buffer.from(response.body), {
        params: { [constants.BROTLI_PARAM_QUALITY]: 4 },
      });
      response.body = compressed;
      headers["content-encoding"] = "br";
      headers["content-length"] = compressed.byteLength;
      headers.vary = headers.vary ? `${headers.vary}, Accept-Encoding` : "Accept-Encoding";
    } else if (acceptEncoding.includes("gzip")) {
      const compressed = gzipSync(Buffer.from(response.body), { level: 6 });
      response.body = compressed;
      headers["content-encoding"] = "gzip";
      headers["content-length"] = compressed.byteLength;
      headers.vary = headers.vary ? `${headers.vary}, Accept-Encoding` : "Accept-Encoding";
    }
  });
});
