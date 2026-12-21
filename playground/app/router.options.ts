import type { RouterConfig } from "@nuxt/schema";
import type { LocationQuery } from "vue-router";

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const ARRAY_INDEX_RE = /^(?:0|[1-9]\d*)$/;

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    return value;
  }
}

function parseBracketKeys(rawKey: string): string[] {
  const firstBracket = rawKey.indexOf("[");
  if (firstBracket === -1) return [rawKey];
  const keys = [rawKey.slice(0, firstBracket)];
  const bracketRe = /\[([^\]]*)\]/g;
  bracketRe.lastIndex = firstBracket;
  let match: RegExpExecArray | null;
  while ((match = bracketRe.exec(rawKey)) !== null) {
    keys.push(match[1] ?? "");
  }
  return keys;
}

function setNestedValue(target: Record<string, any>, keys: string[], value: string) {
  let current: any = target;
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]!;
    if (FORBIDDEN_KEYS.has(key)) return;

    const isLast = i === keys.length - 1;
    if (isLast) {
      if (Array.isArray(current)) {
        if (key === "") {
          current.push(value);
        } else {
          current[Number(key)] = value;
        }
      } else if (key in current) {
        current[key] = Array.isArray(current[key])
          ? [...current[key], value]
          : [current[key], value];
      } else {
        current[key] = value;
      }
      return;
    }

    const nextKey = keys[i + 1]!;
    const nextIsArray = nextKey === "" || ARRAY_INDEX_RE.test(nextKey);
    const existing = current[key];
    if (existing == null || typeof existing !== "object") {
      current[key] = nextIsArray ? [] : {};
    }
    current = current[key];
  }
}

function parseQuery(search: string): LocationQuery {
  const result: Record<string, any> = {};
  const normalized = search.startsWith("?") ? search.slice(1) : search;
  if (!normalized) return result;

  for (const part of normalized.split("&")) {
    if (!part) continue;
    const eqIndex = part.indexOf("=");
    const rawKey = eqIndex === -1 ? part : part.slice(0, eqIndex);
    const rawVal = eqIndex === -1 ? "" : part.slice(eqIndex + 1);
    const decodedKey = safeDecode(rawKey);
    if (!decodedKey) continue;
    setNestedValue(result, parseBracketKeys(decodedKey), safeDecode(rawVal));
  }

  return result;
}

function encodePairs(prefix: string, value: unknown, out: string[]) {
  if (value === undefined) return;
  if (value === null) {
    out.push(`${encodeURIComponent(prefix)}=`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      encodePairs(`${prefix}[${index}]`, item, out);
    });
    return;
  }
  if (typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      encodePairs(`${prefix}[${key}]`, nested, out);
    }
    return;
  }
  out.push(`${encodeURIComponent(prefix)}=${encodeURIComponent(String(value))}`);
}

function stringifyQuery(query: Record<string, unknown>): string {
  const out: string[] = [];
  for (const [key, value] of Object.entries(query)) {
    encodePairs(key, value, out);
  }
  return out.join("&");
}

// https://router.vuejs.org/api/interfaces/routeroptions.html
export default <RouterConfig>{
  parseQuery,
  stringifyQuery,
};
