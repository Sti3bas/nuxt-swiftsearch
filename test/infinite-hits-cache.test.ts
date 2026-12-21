import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

const stateStore = new Map<string, ReturnType<typeof ref>>();

vi.mock("nuxt/app", () => ({
  useState: (key: string, init?: () => unknown) => {
    if (!stateStore.has(key)) {
      stateStore.set(key, ref(init ? init() : undefined));
    }
    return stateStore.get(key)!;
  },
}));

import { useAisInfiniteHitsStatefulCache } from "../src/runtime/composables/useAisInfiniteHitsStatefulCache";

describe("useAisInfiniteHitsStatefulCache", () => {
  it("retains page 0 and all pages up to maxPage inclusive on read", () => {
    stateStore.clear();
    const cache = useAisInfiniteHitsStatefulCache("page-zero-regression");
    const state = { index: "instant_search", page: 0 } as any;
    const page0Hits = [{ objectID: "1" }, { objectID: "2" }] as any;
    const page1Hits = [{ objectID: "3" }] as any;

    cache.write({ state, hits: { 0: page0Hits } });
    expect(cache.read({ state })).toEqual({ 0: page0Hits });

    cache.write({ state: { ...state, page: 1 }, hits: { 1: page1Hits } });
    expect(cache.read({ state: { ...state, page: 1 } })).toEqual({
      0: page0Hits,
      1: page1Hits,
    });
  });
});
