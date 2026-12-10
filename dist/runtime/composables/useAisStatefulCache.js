import { useState } from "nuxt/app";
export const useAisStatefulCache = (key) => {
  const options = { serializable: false };
  const cache = useState(key ?? "swiftsearch_cache_stateful", () => ({}));
  return {
    get(key2, defaultValue, events = {
      miss: () => Promise.resolve()
    }) {
      const keyAsString = JSON.stringify(key2);
      if (keyAsString in cache.value) {
        return Promise.resolve(
          options.serializable ? JSON.parse(cache.value[keyAsString]) : cache.value[keyAsString]
        );
      }
      const promise = defaultValue();
      const miss = events && events.miss || (() => Promise.resolve());
      return promise.then((value) => miss(value)).then(() => promise);
    },
    set(key2, value) {
      cache.value[JSON.stringify(key2)] = options.serializable ? JSON.stringify(value) : value;
      return Promise.resolve(value);
    },
    delete(key2) {
      delete cache.value[JSON.stringify(key2)];
      return Promise.resolve();
    },
    clear() {
      cache.value = {};
      return Promise.resolve();
    }
  };
};
