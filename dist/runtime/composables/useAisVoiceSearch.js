import { connectVoiceSearch } from "instantsearch.js/es/connectors/index.js";
import { ref } from "vue";
import { createWidgetIdScope } from "./widgetIdScope.js";
const createServerVoiceSearchWidget = (widgetParams, widgetId, setIndexScope) => {
  const renderState = {
    isBrowserSupported: false,
    isListening: false,
    toggleListening: () => {
    },
    voiceListeningState: {
      status: "initial",
      transcript: "",
      isSpeechFinal: false,
      errorCode: void 0
    },
    widgetParams
  };
  return {
    $$type: "ais.voiceSearch",
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: setIndexScope,
    init(_initOptions) {
    },
    render() {
    },
    dispose({ state }) {
      return state;
    },
    getRenderState(renderStateMap) {
      return {
        ...renderStateMap,
        voiceSearch: renderState
      };
    },
    getWidgetRenderState() {
      return renderState;
    },
    getWidgetUiState(uiState) {
      return uiState;
    },
    getWidgetSearchParameters(searchParameters) {
      return searchParameters;
    }
  };
};
export const useAisVoiceSearch = (widgetParams = {}, widgetId = "") => {
  const stateRef = ref();
  const widgetIdScope = createWidgetIdScope(widgetId);
  if (import.meta.server) {
    const serverWidget = createServerVoiceSearchWidget(
      widgetParams,
      widgetId,
      widgetIdScope.setIndexScope
    );
    serverWidget.init = ({ instantSearchInstance }) => {
      stateRef.value = {
        ...serverWidget.getWidgetRenderState(),
        instantSearchInstance
      };
      widgetIdScope.provideWidgetState("voiceSearch", stateRef);
    };
    return serverWidget;
  }
  const renderVoiceSearch = (renderState, isFirstRender) => {
    stateRef.value = renderState;
    if (isFirstRender) {
      widgetIdScope.provideWidgetState("voiceSearch", stateRef);
    }
    return () => {
    };
  };
  const customVoiceSearch = connectVoiceSearch(renderVoiceSearch);
  return {
    ...customVoiceSearch(widgetParams),
    $$widgetParams: widgetParams,
    $$widgetId: widgetId,
    $$setIndexScope: widgetIdScope.setIndexScope
  };
};
