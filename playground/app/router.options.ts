import type { RouterConfig } from "@nuxt/schema";
import { parse, stringify } from "picoquery";

const QUERY_OPTIONS = { nesting: true, nestingSyntax: "index" } as const;

// https://router.vuejs.org/api/interfaces/routeroptions.html
export default <RouterConfig>{
  parseQuery: (query) =>
    parse(query.replace(/%5B/gi, "[").replace(/%5D/gi, "]"), QUERY_OPTIONS) as ReturnType<
      NonNullable<RouterConfig["parseQuery"]>
    >,
  stringifyQuery: (query) => stringify(query, QUERY_OPTIONS),
};
