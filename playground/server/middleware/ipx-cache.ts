// Enforce immutable long-lived cache headers on IPX-optimized image responses.
export default defineEventHandler((event) => {
  if (!event.path.startsWith("/_ipx/")) {
    return;
  }
  const res = event.node.res;
  const originalSetHeader = res.setHeader.bind(res);
  res.setHeader = ((name: string, value: number | string | readonly string[]) => {
    if (name.toLowerCase() === "cache-control") {
      return originalSetHeader(name, "public, max-age=31536000, immutable");
    }
    return originalSetHeader(name, value);
  }) as typeof res.setHeader;
});
