import { hash } from "ohash";
import { waitForResults, getInitialResults } from "instantsearch.js/es/lib/server";
import { isIndexWidget } from "instantsearch.js/es/lib/utils";
import { computed, inject, nextTick, provide, shallowRef, triggerRef } from "vue";
import { useState } from "nuxt/app";
const STATUS_KEY = "swiftsearchStatus";
const ERROR_KEY = "swiftsearchError";
const retryStates = /* @__PURE__ */ new WeakMap();
export const useInstantSearch = (instance) => {
  const _searchInstance = instance ?? inject("searchInstance");
  let status = inject(STATUS_KEY, null);
  let error = inject(ERROR_KEY, null);
  if (!status || !error) {
    status = shallowRef("idle");
    error = shallowRef(void 0);
    provide(STATUS_KEY, status);
    provide(ERROR_KEY, error);
  }
  const getInstance = () => {
    if (!_searchInstance || _searchInstance.value === null) {
      throw new Error("instantiate instantsearch first");
    }
    return _searchInstance;
  };
  const parentIndex = computed(() => {
    return getInstance().value.mainIndex;
  });
  const setup = async (widgets, instanceKey = "") => {
    const _results = useState(`instantsearch_ssr_results_${instanceKey}`);
    const instance2 = getInstance();
    const mainIndex = instance2.value.mainIndex;
    if (!mainIndex.getWidgets().length) {
      mainIndex.addWidgets(widgets);
    } else {
      applyWidgetDiff(mainIndex, widgets);
    }
    const search = instance2.value;
    if (import.meta.server && !search.started && !_results.value) {
      search.start();
      search.started = false;
      const params = await waitForResults(search);
      _results.value = getInitialResults(mainIndex, params);
    }
    if (import.meta.client && !search.started) {
      const initialResults = _results.value;
      if (initialResults) {
        search._initialResults = initialResults;
        _results.value = null;
      }
      search.on("error", ({ error: searchError }) => {
        if (search.helper?.state) {
          retryStates.set(search, search.helper.state);
        }
        error.value = searchError;
        status.value = "error";
      });
      attachStatusListeners(search, status, error);
      search.start();
      search.mainHelper?.on("searchQueueEmpty", () => {
        search.once("render", () => {
          triggerRef(_searchInstance);
        });
      });
      if (!initialResults) {
        await nextTick();
        if (search.mainHelper?.hasPendingRequests()) {
          await new Promise((resolve) => {
            search.mainHelper.once("searchQueueEmpty", () => {
              search.once("render", () => resolve());
            });
          });
        }
      }
    }
  };
  const retry = () => {
    const search = getInstance().value;
    if (!search.helper) return;
    const retryState = search.status === "error" ? retryStates.get(search) : void 0;
    if (retryState) search.helper.setState(retryState);
    search.helper.search();
  };
  return {
    getInstance,
    parentIndex,
    setup,
    status,
    error,
    retry
  };
};
const widgetIdentity = (widget) => {
  if (isIndexWidget(widget)) return `index:${widget.getIndexId()}`;
  if (widget.$$widgetId) return `id:${widget.$$type}:${widget.$$widgetId}`;
  return `params:${widget.$$type}:${hash(widget.$$widgetParams ?? null)}`;
};
const applyWidgetDiff = (parent, nextWidgets) => {
  const current = /* @__PURE__ */ new Map();
  for (const widget of parent.getWidgets()) {
    current.set(widgetIdentity(widget), widget);
  }
  const toAdd = [];
  for (const next of nextWidgets) {
    const identity = widgetIdentity(next);
    const existing = current.get(identity);
    current.delete(identity);
    if (!existing) {
      toAdd.push(next);
    } else if (isIndexWidget(existing) && isIndexWidget(next)) {
      applyWidgetDiff(existing, next.getWidgets());
    } else if (hash(existing.$$widgetParams ?? null) !== hash(next.$$widgetParams ?? null)) {
      parent.updateWidget(existing, next);
    }
  }
  if (current.size) parent.removeWidgets([...current.values()]);
  if (toAdd.length) parent.addWidgets(toAdd);
};
const attachStatusListeners = (instance, status, error) => {
  const tagged = instance;
  if (tagged.__swiftsearchStatusAttached) return;
  tagged.__swiftsearchStatusAttached = true;
  const sync = () => {
    status.value = instance.status;
    error.value = instance.error;
    if (instance.status === "idle") retryStates.delete(instance);
  };
  sync();
  instance.on("render", sync);
};
