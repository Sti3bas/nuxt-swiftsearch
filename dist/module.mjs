import { defineNuxtModule, assertNuxtCompatibility, createResolver, addVitePlugin, addImportsDir, addImports, addComponentsDir } from '@nuxt/kit';
import { BindingTypes, createTransformContext, createRoot, stringifyExpression, processExpression, createSimpleExpression, NodeTypes, parse as parse$1 } from '@vue/compiler-dom';
import { parse, compileScript } from '@vue/compiler-sfc';
import MagicString from 'magic-string';
import { sep, resolve, relative, dirname } from 'node:path';
import { readFileSync, statSync, existsSync } from 'node:fs';

const SWIFTSEARCH_UNREF_ALIAS = "__swiftsearchUnref";
class UnhoistableExpressionError extends Error {
  constructor(identifier) {
    super(`unhoistable identifier \`${identifier}\``);
    this.identifier = identifier;
  }
}
const CTX_IDENTIFIER_RE = /_ctx\.([A-Za-z_$][A-Za-z0-9_$]*)/g;
const compileExpression = (source, bindingMetadata) => {
  const transformContext = createTransformContext(createRoot([]), {
    prefixIdentifiers: true,
    inline: true,
    bindingMetadata
  });
  return stringifyExpression(
    processExpression(createSimpleExpression(source, false), transformContext)
  );
};
const resolveProviderBinding = (identifier, provider) => {
  const binding = provider.bindings[identifier];
  if (binding === BindingTypes.PROPS) {
    provider.referencedProps.add(identifier);
    return binding;
  }
  if (binding === BindingTypes.PROPS_ALIASED) {
    const original = provider.bindings.__propsAliases?.[identifier];
    if (original) provider.referencedProps.add(original);
    return binding;
  }
  if (provider.imports.has(identifier)) {
    return BindingTypes.SETUP_MAYBE_REF;
  }
  throw new UnhoistableExpressionError(identifier);
};
const normalizeExpression = (expression, context) => {
  const source = expression.trim();
  if (!source || !context) return source;
  let identifiers;
  try {
    const probe = compileExpression(source, {});
    identifiers = [...new Set(Array.from(probe.matchAll(CTX_IDENTIFIER_RE), (match) => match[1]))];
  } catch {
    return source;
  }
  if (!identifiers.length) return source;
  const bindingMetadata = {};
  for (const identifier of identifiers) {
    if (context.loop?.localBindings.has(identifier)) {
      bindingMetadata[identifier] = BindingTypes.SETUP_CONST;
    } else if (context.provider) {
      bindingMetadata[identifier] = resolveProviderBinding(identifier, context.provider);
    } else {
      bindingMetadata[identifier] = BindingTypes.SETUP_MAYBE_REF;
    }
  }
  if (context.provider?.bindings.__propsAliases) {
    bindingMetadata.__propsAliases = context.provider.bindings.__propsAliases;
  }
  let code;
  try {
    code = compileExpression(source, bindingMetadata);
  } catch {
    return source;
  }
  if (!code.includes("_unref(")) return code;
  context.usesUnref = true;
  return code.replace(/\b_unref\b/g, SWIFTSEARCH_UNREF_ALIAS);
};
const getDirectiveExpression = (directive, context) => {
  const expression = directive.exp;
  if (!expression) return "";
  return normalizeExpression(
    expression.type === NodeTypes.SIMPLE_EXPRESSION ? expression.content : expression.loc.source,
    context
  );
};

const WIDGET_COMPONENTS = {
  AisAutocomplete: { composable: "useAisAutocomplete", usesId: true },
  AisBreadcrumb: { composable: "useAisBreadcrumb", usesId: true },
  AisClearRefinements: { composable: "useAisClearRefinements", usesId: true },
  AisConfigure: { composable: "useAisConfigure" },
  AisConfigureRelatedItems: { composable: "useAisConfigureRelatedItems" },
  AisCurrentRefinements: { composable: "useAisCurrentRefinements", usesId: true },
  AisDynamicWidgets: { composable: "useAisDynamicWidgets", usesId: true },
  AisExperimentalConfigureRelatedItems: { composable: "useAisConfigureRelatedItems" },
  AisExperimentalDynamicWidgets: { composable: "useAisDynamicWidgets", usesId: true },
  AisHierarchicalMenu: { composable: "useAisHierarchicalMenu", usesId: true },
  AisHits: { composable: "useAisHits", usesId: true },
  AisHitsPerPage: { composable: "useAisHitsPerPage", usesId: true },
  AisInfiniteHits: { composable: "useAisInfiniteHits", usesId: true },
  AisMenu: { composable: "useAisMenu", usesId: true },
  AisMenuSelect: { composable: "useAisMenu", usesId: true },
  AisNumericMenu: { composable: "useAisNumericMenu", usesId: true },
  AisPagination: { composable: "useAisPagination", usesId: true },
  AisPoweredBy: { composable: "useAisPoweredBy", usesId: true },
  AisQueryRuleContext: { composable: "useAisQueryRuleContext" },
  AisQueryRuleCustomData: { composable: "useAisQueryRuleCustomData", usesId: true },
  AisRangeInput: { composable: "useAisRangeInput", usesId: true },
  AisRatingMenu: { composable: "useAisRatingMenu", usesId: true },
  AisRefinementList: { composable: "useAisRefinementList", usesId: true },
  AisRelevantSort: { composable: "useAisRelevantSort", usesId: true },
  AisSearchBox: { composable: "useAisSearchBox", usesId: true },
  AisSortBy: { composable: "useAisSortBy", usesId: true },
  AisStats: { composable: "useAisStats", usesId: true },
  AisToggleRefinement: { composable: "useAisToggleRefinement", usesId: true },
  AisVoiceSearch: { composable: "useAisVoiceSearch", usesId: true }
};
const toPascalCase = (value) => value.split("-").filter(Boolean).map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1)).join("");
const normalizeAisTag = (tag) => {
  if (tag.startsWith("Ais")) return tag;
  if (tag.startsWith("ais-")) return `Ais${toPascalCase(tag.slice(4))}`;
  if (tag.startsWith("ais")) {
    return `Ais${tag.slice(3)}`;
  }
  return tag;
};
const hasInstantSearchRoot = (code) => /<AisInstantSearch|<ais-instant-search/.test(code);
const usesVueInstantSearch = (code) => /from\s+["']vue-instantsearch/.test(code);

const toCamelCase = (value) => value.replace(/-([a-zA-Z0-9])/g, (_, char) => char.toUpperCase());
const isIdentifier = (value) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(value);
const renderObjectKey = (key) => isIdentifier(key) ? key : JSON.stringify(key);
const shouldIgnoreProp = (name) => {
  const lowered = name.toLowerCase();
  return lowered === "id" || lowered === "class" || lowered === "style" || lowered === "key" || lowered === "ref" || lowered === "is" || lowered === "slot" || lowered.startsWith("data-") || lowered.startsWith("aria-");
};
const indent = (value, size) => {
  const prefix = " ".repeat(size);
  return value.split("\n").map((line) => `${prefix}${line}`).join("\n");
};
const toEntriesArrayExpression = (entries) => {
  if (!entries.length) {
    return "[]";
  }
  return `[
${entries.map((entry) => indent(entry, 2)).join(",\n")}
]`;
};
const toConditionalEntriesExpression = (branches) => {
  let expression = "[]";
  for (let index = branches.length - 1; index >= 0; index--) {
    const branch = branches[index];
    const branchEntries = toEntriesArrayExpression(branch.entries);
    if (branch.kind === "else") {
      expression = branchEntries;
      continue;
    }
    expression = `(${branch.condition}) ? ${branchEntries} : ${expression}`;
  }
  return expression;
};
const findStartTagClose = (source) => {
  let quote = null;
  for (let index = 0; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === ">") {
      return index;
    }
  }
  return -1;
};
const getTagAttributeInsertIndex = (node, templateOffset) => {
  const closeIndex = findStartTagClose(node.loc.source);
  if (closeIndex < 0) return null;
  const offsetInNode = node.loc.source[closeIndex - 1] === "/" ? closeIndex - 1 : closeIndex;
  return templateOffset + node.loc.start.offset + offsetInNode;
};
const hasWidgetsProp = (node) => {
  for (const prop of node.props) {
    if (prop.type === NodeTypes.ATTRIBUTE && prop.name === "widgets") {
      return true;
    }
    if (prop.type === NodeTypes.DIRECTIVE && prop.name === "bind" && prop.arg?.type === NodeTypes.SIMPLE_EXPRESSION && prop.arg.isStatic && prop.arg.content === "widgets") {
      return true;
    }
  }
  return false;
};
const directiveSource = (directive) => directive.exp?.type === NodeTypes.SIMPLE_EXPRESSION ? directive.exp.content : directive.exp?.loc.source ?? "";
const getControlFlow = (node) => {
  let forDirective;
  let conditional;
  for (const prop of node.props) {
    if (prop.type !== NodeTypes.DIRECTIVE) continue;
    if (prop.name === "for") {
      forDirective = prop;
    } else if (prop.name === "if" || prop.name === "else-if") {
      conditional = { kind: prop.name, condition: directiveSource(prop) };
    } else if (prop.name === "else") {
      conditional = { kind: "else" };
    }
  }
  if (forDirective && conditional) return { kind: "for-and-if" };
  if (forDirective) return { kind: "for", forDirective };
  return conditional ?? { kind: "none" };
};
const findBoundAttribute = (node, name) => {
  for (const prop of node.props) {
    if (prop.type === NodeTypes.DIRECTIVE && prop.name === "bind" && prop.arg?.type === NodeTypes.SIMPLE_EXPRESSION && prop.arg.isStatic && prop.arg.content === name) {
      return directiveSource(prop).trim() || void 0;
    }
  }
  return void 0;
};
const SYNTHETIC_LOOP_INDEX_ALIAS = "__swiftsearchI";
const parseForDirective = (directive) => {
  const parseResult = directive.forParseResult;
  if (!parseResult?.source || !directive.exp) {
    return { ok: false, reason: "the v-for expression could not be parsed" };
  }
  const { source, value, key, index } = parseResult;
  const valueAlias = value?.loc.source.trim();
  const keyAlias = key?.loc.source.trim();
  const indexAlias = index?.loc.source.trim();
  if (!valueAlias) {
    return { ok: false, reason: "v-for without an item alias is not supported" };
  }
  if (!isIdentifier(valueAlias)) {
    return {
      ok: false,
      reason: "destructured v-for aliases are not supported; use a simple identifier (for example `item in items`)"
    };
  }
  if (keyAlias !== void 0 && !isIdentifier(keyAlias)) {
    return { ok: false, reason: "the v-for key/index alias must be a simple identifier" };
  }
  if (indexAlias !== void 0 && !isIdentifier(indexAlias)) {
    return { ok: false, reason: "the v-for index alias must be a simple identifier" };
  }
  if (indexAlias !== void 0 && keyAlias === void 0) {
    return { ok: false, reason: "v-for with a skipped key alias is not supported" };
  }
  return { ok: true, rawSource: source.loc.source, valueAlias, keyAlias, indexAlias };
};
const isIgnorableControlFlowSibling = (node) => {
  if (node.type === NodeTypes.COMMENT) {
    return true;
  }
  return node.type === NodeTypes.TEXT && !node.content.trim();
};
const findInstantSearchRoots = (children) => {
  const nodes = [];
  const visit = (nodesToVisit) => {
    for (const child of nodesToVisit) {
      if (child.type !== NodeTypes.ELEMENT) continue;
      const element = child;
      const tag = normalizeAisTag(element.tag);
      if (tag === "AisInstantSearch") {
        nodes.push(element);
        continue;
      }
      if (element.children.length) {
        visit(element.children);
      }
    }
  };
  visit(children);
  return nodes;
};

function* boundProps(node, context) {
  for (const prop of node.props) {
    if (prop.type === NodeTypes.ATTRIBUTE) {
      yield {
        name: prop.name,
        key: toCamelCase(prop.name),
        valueExpr: prop.value ? JSON.stringify(prop.value.content) : "true",
        isStatic: true
      };
      continue;
    }
    if (prop.type !== NodeTypes.DIRECTIVE || prop.name !== "bind") continue;
    if (!prop.arg) {
      const spread = getDirectiveExpression(prop, context);
      if (spread) yield { spread };
      continue;
    }
    if (prop.arg.type !== NodeTypes.SIMPLE_EXPRESSION || !prop.arg.isStatic) continue;
    yield {
      name: prop.arg.content,
      key: toCamelCase(prop.arg.content),
      valueExpr: getDirectiveExpression(prop, context) || "true",
      isStatic: false
    };
  }
}
const toObjectExpression = (entries) => entries.length ? `{ ${entries.join(", ")} }` : "{}";
const readId = (prop) => ({
  idExpr: prop.isStatic && prop.valueExpr === "true" ? '""' : prop.valueExpr,
  idIsStatic: prop.isStatic
});
const extractWidgetProps = (node, context) => {
  const entries = [];
  let id;
  for (const prop of boundProps(node, context)) {
    if ("spread" in prop) {
      entries.push(`...(${prop.spread})`);
    } else if (prop.key === "id") {
      id = readId(prop);
    } else if (!shouldIgnoreProp(prop.name)) {
      entries.push(`${renderObjectKey(prop.key)}: ${prop.valueExpr}`);
    }
  }
  return { paramsExpr: toObjectExpression(entries), ...id };
};
const extractHierarchicalMenuProps = (node, context) => {
  const entries = [];
  let id;
  let attribute;
  let attributes;
  for (const prop of boundProps(node, context)) {
    if ("spread" in prop) {
      entries.push(`...(${prop.spread})`);
    } else if (prop.key === "id") {
      id = readId(prop);
    } else if (prop.key === "attribute") {
      attribute = prop.valueExpr;
    } else if (prop.key === "attributes") {
      attributes = prop.valueExpr;
    } else if (!shouldIgnoreProp(prop.name)) {
      entries.push(`${renderObjectKey(prop.key)}: ${prop.valueExpr}`);
    }
  }
  const resolvedAttributes = attributes ?? (attribute ? `[${attribute}]` : void 0);
  if (resolvedAttributes) entries.push(`attributes: ${resolvedAttributes}`);
  return {
    paramsExpr: toObjectExpression(entries),
    ...id,
    invalidReason: resolvedAttributes ? void 0 : "missing an attribute / attributes prop"
  };
};
const extractIndexProps = (node, context) => {
  const entries = [];
  let hasIndexName = false;
  for (const prop of boundProps(node, context)) {
    if ("spread" in prop) {
      entries.push(`...(${prop.spread})`);
    } else if (prop.key === "index" || prop.key === "indexName") {
      entries.push(`indexName: ${prop.valueExpr}`);
      hasIndexName = true;
    } else if (prop.key === "indexId") {
      entries.push(`indexId: ${prop.valueExpr}`);
    }
  }
  return {
    paramsExpr: toObjectExpression(entries),
    invalidReason: hasIndexName ? void 0 : "missing an index / index-name prop"
  };
};
const extractComponentProps = (node, context) => {
  const entries = [];
  const passedProps = [];
  let hasSpread = false;
  for (const prop of boundProps(node, context)) {
    if ("spread" in prop) {
      entries.push(`...(${prop.spread})`);
      hasSpread = true;
    } else if (!shouldIgnoreProp(prop.name)) {
      entries.push(`${renderObjectKey(prop.key)}: ${prop.valueExpr}`);
      passedProps.push(prop.key);
    }
  }
  return { paramsExpr: toObjectExpression(entries), passedProps, hasSpread };
};

const normalizeComponentTag = (tag) => tag.includes("-") ? toPascalCase(tag) : tag;
const RELATIVE_VUE_IMPORT_RE = /import\s+([A-Za-z_$][\w$]*)\s+from\s+["'](\.\.?\/[^"']+\.vue)["']/g;
const createTagResolver = (scriptContents, importerDir, registryResolve, isExcluded) => {
  const localImports = /* @__PURE__ */ new Map();
  for (const content of scriptContents) {
    if (!content) continue;
    for (const match of content.matchAll(RELATIVE_VUE_IMPORT_RE)) {
      localImports.set(match[1], resolve(importerDir, match[2]));
    }
  }
  return (rawTag) => {
    const pascal = normalizeComponentTag(rawTag);
    const local = localImports.get(pascal) ?? localImports.get(rawTag);
    if (local) {
      return isExcluded(local) ? void 0 : { filePath: local, mode: "all" };
    }
    if (!registryResolve) return void 0;
    const resolved = registryResolve(pascal) ?? (pascal.startsWith("Lazy") ? registryResolve(pascal.slice(4)) : void 0);
    if (resolved && resolved.filePath.endsWith(".vue") && !isExcluded(resolved.filePath)) {
      return resolved;
    }
    return void 0;
  };
};
const createExclusionCheck = (exclude = []) => {
  const prefixes = exclude.map((dir) => dir.endsWith(sep) ? dir : dir + sep);
  return (filePath) => filePath.includes(`${sep}node_modules${sep}`) || prefixes.some((prefix) => filePath.startsWith(prefix));
};

const SWIFTSEARCH_ID_PREFIX_ATTR = "data-swiftsearch-id-prefix";
const SWIFTSEARCH_FACTORY_NAME = "__swiftsearchWidgets";
const SWIFTSEARCH_FACTORY_PROPS = "__props";
const SWIFTSEARCH_FACTORY_PREFIX = "__swiftsearchIdPrefix";

const RENDER_LIST_ALIAS = "__swiftsearchRenderList";
const FRAMEWORK_COMPONENT_TAGS = /* @__PURE__ */ new Set([
  "Transition",
  "TransitionGroup",
  "KeepAlive",
  "Suspense",
  "Teleport",
  "ClientOnly",
  "DevOnly",
  "ServerPlaceholder",
  "NuxtClientFallback",
  "NuxtErrorBoundary",
  "NuxtImg",
  "NuxtLayout",
  "NuxtLink",
  "NuxtLoadingIndicator",
  "NuxtPage",
  "NuxtPicture",
  "RouterLink",
  "RouterView"
]);
const DYNAMIC_WIDGET_TAGS = /* @__PURE__ */ new Set(["AisDynamicWidgets", "AisExperimentalDynamicWidgets"]);
const LOOP_UNSUPPORTED_TAGS = /* @__PURE__ */ new Set(["AisIndex", ...DYNAMIC_WIDGET_TAGS]);
const PREFIX_GUARD = `$attrs['${SWIFTSEARCH_ID_PREFIX_ATTR}']`;
const looksLikeComponentTag = (tag) => /^[A-Z]/.test(tag) || /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(tag);
const isBridgeCandidate = (element) => looksLikeComponentTag(element.tag) && !FRAMEWORK_COMPONENT_TAGS.has(normalizeComponentTag(element.tag)) && !normalizeAisTag(element.tag).startsWith("Ais");
const useComposableAlias = (composable, context) => {
  context.usedComposables.add(composable);
  const existing = context.aliasByComposable.get(composable);
  if (existing) return existing;
  const alias = `__swiftsearch${composable.charAt(0).toUpperCase()}${composable.slice(1)}`;
  context.aliasByComposable.set(composable, alias);
  return alias;
};
const skipNode = (context, tag, reason) => {
  context.skipped.push({ tag, reason });
};
const hoist = (context, tag, run) => {
  try {
    return run();
  } catch (error) {
    if (!(error instanceof UnhoistableExpressionError)) throw error;
    skipNode(
      context,
      tag,
      `expression uses component-local state \`${error.identifier}\`; widget factories run at module scope, so pass the value in as a prop or import it`
    );
    return void 0;
  }
};
const insertAttribute = (element, content, context) => {
  const index = getTagAttributeInsertIndex(element, context.templateOffset);
  if (index !== null) context.edits.push({ start: index, content });
};
const generateId = (context) => {
  const ordinal = ++context.idCounter;
  const suffix = (side) => context.loop ? `-\${${context.loop.idSuffix[side]}}` : "";
  if (context.provider) {
    return {
      factoryArg: `\`\${${SWIFTSEARCH_FACTORY_PREFIX}}-${ordinal}${suffix("factory")}\``,
      templateAttr: (name) => ` :${name}="${PREFIX_GUARD} != null ? \`\${${PREFIX_GUARD}}-${ordinal}${suffix("template")}\` : undefined"`
    };
  }
  const base = `swiftsearch-${context.rootIndex}-${ordinal}`;
  if (!context.loop) {
    return {
      factoryArg: JSON.stringify(base),
      templateAttr: (name) => ` ${name}="${base}"`
    };
  }
  return {
    factoryArg: `\`${base}${suffix("factory")}\``,
    templateAttr: (name) => ` :${name}="\`${base}${suffix("template")}\`"`
  };
};
const resolveWidgetIdArg = (widgetConfig, element, props, context) => {
  if (!widgetConfig.usesId) return { kind: "none" };
  if (!props.idExpr) {
    const id = generateId(context);
    insertAttribute(element, id.templateAttr("id"), context);
    return { kind: "ok", arg: id.factoryArg };
  }
  if (context.loop && props.idIsStatic) {
    return {
      kind: "unsupported",
      reason: "a static id inside v-for would be shared by every iteration; use a dynamic :id derived from the loop item"
    };
  }
  if (context.provider && props.idIsStatic) {
    context.notices.push(
      `static id ${props.idExpr} on <${element.tag}> is shared across all instances of this component; use a dynamic :id if instances must not share state`
    );
  }
  const dedupeKey = `${widgetConfig.composable}::${context.loop?.sourceCode ?? ""}::${props.idExpr}`;
  if (context.seenExplicitIds.has(dedupeKey)) return { kind: "duplicate" };
  context.seenExplicitIds.add(dedupeKey);
  return { kind: "ok", arg: props.idExpr };
};
const collectWidget = (element, tag, widgetConfig, context) => {
  const extract = tag === "AisHierarchicalMenu" ? extractHierarchicalMenuProps : extractWidgetProps;
  const props = hoist(context, tag, () => extract(element, context));
  if (!props) return [];
  if (props.invalidReason) {
    skipNode(context, tag, props.invalidReason);
    return [];
  }
  const id = resolveWidgetIdArg(widgetConfig, element, props, context);
  if (id.kind === "unsupported") {
    skipNode(context, tag, id.reason);
    return [];
  }
  const alias = useComposableAlias(widgetConfig.composable, context);
  const args = id.kind === "ok" ? `${props.paramsExpr}, ${id.arg}` : props.paramsExpr;
  const calls = id.kind === "duplicate" ? [] : [`${alias}(${args})`];
  return DYNAMIC_WIDGET_TAGS.has(tag) ? [...calls, ...collectWidgets(element.children, context)] : calls;
};
const collectIndex = (element, context) => {
  const props = hoist(context, "AisIndex", () => extractIndexProps(element, context));
  if (!props) return [];
  if (props.invalidReason) {
    skipNode(context, "AisIndex", props.invalidReason);
    return [];
  }
  const parentSeenExplicitIds = context.seenExplicitIds;
  context.seenExplicitIds = /* @__PURE__ */ new Set();
  const nested = collectWidgets(element.children, context);
  context.seenExplicitIds = parentSeenExplicitIds;
  const alias = useComposableAlias("useAisIndex", context);
  const nestedArray = nested.length ? `[
${nested.map((entry) => indent(entry, 2)).join(",\n")}
]` : "[]";
  return [`${alias}(${props.paramsExpr}).addWidgets(${nestedArray})`];
};
const toImportSpecifier = (fromDir, filePath) => {
  const relativePath = relative(fromDir, filePath).split(sep).join("/");
  return relativePath.startsWith(".") ? relativePath : `./${relativePath}`;
};
const resolveProviderAlias = (filePath, discovery) => {
  const existing = discovery.providerAliasByPath.get(filePath);
  if (existing) return existing;
  const alias = `__swiftsearchProvider${discovery.providerAliasByPath.size + 1}`;
  discovery.providerAliasByPath.set(filePath, alias);
  discovery.providerImports.push(
    `import { ${SWIFTSEARCH_FACTORY_NAME} as ${alias} } from "${toImportSpecifier(discovery.sourceDir, filePath)}";`
  );
  return alias;
};
const collectComponentBridge = (element, resolved, discovery, context) => {
  const collectSlot = () => collectWidgets(element.children, context);
  if (resolved.mode === "server") {
    context.notices.push(
      `<${element.tag}> is a server component; widgets inside it cannot be auto-discovered (server islands cannot receive client widget state). Move the widgets to a regular component or declare them on the root.`
    );
    return collectSlot();
  }
  discovery.watchFiles.add(resolved.filePath);
  const analysis = discovery.analyzeChild(resolved.filePath, discovery.visited);
  analysis.watchFiles.forEach((file) => discovery.watchFiles.add(file));
  if (analysis.cyclic) {
    discovery.encounteredCycle = true;
    context.notices.push(
      `<${element.tag}> (${resolved.filePath}) creates a circular component reference; its widgets were not auto-discovered`
    );
    return collectSlot();
  }
  if (!analysis.isProvider) return collectSlot();
  const props = hoist(context, element.tag, () => extractComponentProps(element, context));
  if (!props) return collectSlot();
  if (!props.hasSpread) {
    const missing = analysis.referencedProps.filter((name) => !props.passedProps.includes(name));
    if (missing.length) {
      context.notices.push(
        `<${element.tag}> does not pass prop(s) ${missing.map((name) => `\`${name}\``).join(", ")} that its widgets read; those widget params will be undefined`
      );
    }
  }
  if (analysis.skipped.length) {
    context.notices.push(
      `<${element.tag}> (${resolved.filePath}) has ${analysis.skipped.length} widget(s) the transform could not hoist \u2014 see the warnings emitted for that file`
    );
  }
  const alias = resolveProviderAlias(resolved.filePath, discovery);
  const prefix = generateId(context);
  insertAttribute(element, prefix.templateAttr(SWIFTSEARCH_ID_PREFIX_ATTR), context);
  return [`...${alias}(${props.paramsExpr}, ${prefix.factoryArg})`, ...collectSlot()];
};
const collectElementWidgets = (element, context) => {
  const tag = normalizeAisTag(element.tag);
  if (tag === "AisInstantSearch") return [];
  if (tag === "AisIndex") return collectIndex(element, context);
  const widgetConfig = WIDGET_COMPONENTS[tag];
  if (widgetConfig) return collectWidget(element, tag, widgetConfig, context);
  const { discovery } = context;
  const resolved = discovery && isBridgeCandidate(element) && discovery.resolveTag(element.tag);
  if (resolved) return collectComponentBridge(element, resolved, discovery, context);
  return collectWidgets(element.children, context);
};
const findLoopUnsupportedTag = (element) => {
  const tag = normalizeAisTag(element.tag);
  if (LOOP_UNSUPPORTED_TAGS.has(tag)) return tag;
  for (const child of element.children) {
    if (child.type !== NodeTypes.ELEMENT) continue;
    const found = findLoopUnsupportedTag(child);
    if (found) return found;
  }
  return null;
};
const collectForElement = (element, forDirective, context) => {
  const tag = normalizeAisTag(element.tag);
  if (context.loop) {
    skipNode(context, tag, "nested v-for loops are not supported");
    return [];
  }
  const offendingTag = findLoopUnsupportedTag(element);
  if (offendingTag) {
    skipNode(
      context,
      offendingTag,
      "v-for over <AisIndex> or <AisDynamicWidgets> scopes is not supported"
    );
    return [];
  }
  const parsed = parseForDirective(forDirective);
  if ("reason" in parsed) {
    skipNode(context, tag, parsed.reason);
    return [];
  }
  const sourceCode = hoist(context, tag, () => normalizeExpression(parsed.rawSource, context));
  if (sourceCode === void 0) return [];
  const keySource = findBoundAttribute(element, "key");
  const usableKey = keySource && !/["`]/.test(keySource) ? keySource : void 0;
  const positionAlias = parsed.keyAlias ?? (usableKey ? void 0 : SYNTHETIC_LOOP_INDEX_ALIAS);
  const callbackParams = [parsed.valueAlias, positionAlias, parsed.indexAlias].filter(
    (param) => param !== void 0
  );
  context.loop = {
    sourceCode,
    idSuffix: { template: "", factory: "" },
    localBindings: new Set(callbackParams)
  };
  const editsSnapshot = context.edits.length;
  let entries = [];
  try {
    if (usableKey) {
      const keyCode = hoist(context, tag, () => normalizeExpression(usableKey, context));
      if (keyCode === void 0) return [];
      context.loop.idSuffix = { template: usableKey, factory: keyCode };
    } else {
      context.loop.idSuffix = { template: positionAlias, factory: positionAlias };
    }
    entries = collectElementWidgets(element, context);
  } finally {
    context.loop = void 0;
  }
  if (!entries.length) {
    context.edits.length = editsSnapshot;
    return [];
  }
  if (!usableKey) {
    context.notices.push(
      `<${element.tag} v-for="${forDirective.exp.loc.source}"> has no usable :key; widget ids follow item positions, so removing an item re-creates the widgets after it`
    );
  }
  if (positionAlias === SYNTHETIC_LOOP_INDEX_ALIAS) {
    const exp = forDirective.exp;
    context.edits.push({
      start: context.templateOffset + exp.loc.start.offset,
      end: context.templateOffset + exp.loc.end.offset,
      content: `(${parsed.valueAlias}, ${SYNTHETIC_LOOP_INDEX_ALIAS}) in ${parsed.rawSource}`
    });
  }
  context.usesRenderList = true;
  return [
    `...${RENDER_LIST_ALIAS}(${sourceCode}, (${callbackParams.join(", ")}) => [
${entries.map((entry) => indent(entry, 2)).join(",\n")}
]).flat()`
  ];
};
const readConditionalChain = (children, start) => {
  const first = children[start];
  const branches = [
    { element: first, flow: getControlFlow(first) }
  ];
  let end = start + 1;
  for (let cursor = start + 1; cursor < children.length; cursor++) {
    const candidate = children[cursor];
    if (candidate.type !== NodeTypes.ELEMENT) {
      if (isIgnorableControlFlowSibling(candidate)) continue;
      break;
    }
    const flow = getControlFlow(candidate);
    if (flow.kind !== "else-if" && flow.kind !== "else") break;
    branches.push({ element: candidate, flow });
    end = cursor + 1;
    if (flow.kind === "else") break;
  }
  return { branches, end };
};
const collectConditionalChain = (branches, context) => {
  const tag = normalizeAisTag(branches[0].element.tag);
  const conditions = hoist(
    context,
    tag,
    () => branches.map(
      ({ flow }) => flow.kind === "else" ? void 0 : normalizeExpression(flow.condition, context)
    )
  );
  if (!conditions) return [];
  if (branches.some(({ flow }, index) => flow.kind !== "else" && !conditions[index])) {
    skipNode(context, tag, "v-if / v-else-if with an empty condition");
    return [];
  }
  const compiled = branches.map(({ element, flow }, index) => ({
    kind: flow.kind,
    condition: conditions[index],
    entries: collectElementWidgets(element, context)
  }));
  if (compiled.every((branch) => !branch.entries.length)) return [];
  return [`...(${toConditionalEntriesExpression(compiled)})`];
};
const collectWidgets = (children, context) => {
  const expressions = [];
  for (let index = 0; index < children.length; index++) {
    const child = children[index];
    if (child.type !== NodeTypes.ELEMENT) continue;
    const flow = getControlFlow(child);
    switch (flow.kind) {
      case "for-and-if":
        skipNode(
          context,
          normalizeAisTag(child.tag),
          "v-if and v-for on the same element is not supported; move the v-if to a wrapper <template>"
        );
        break;
      case "for":
        expressions.push(...collectForElement(child, flow.forDirective, context));
        break;
      case "if": {
        const chain = readConditionalChain(children, index);
        expressions.push(...collectConditionalChain(chain.branches, context));
        index = chain.end - 1;
        break;
      }
      case "else-if":
      case "else":
        skipNode(
          context,
          normalizeAisTag(child.tag),
          "v-else / v-else-if without a matching v-if in the same parent"
        );
        break;
      default:
        expressions.push(...collectElementWidgets(child, context));
    }
  }
  return expressions;
};
const collectUnscannableComponentTags = (children, resolveTag) => {
  const tags = /* @__PURE__ */ new Set();
  const visit = (nodes) => {
    for (const child of nodes) {
      if (child.type !== NodeTypes.ELEMENT) continue;
      if (child.children.length) {
        visit(child.children);
      } else if (isBridgeCandidate(child) && !resolveTag?.(child.tag)) {
        tags.add(child.tag);
      }
    }
  };
  visit(children);
  return [...tags];
};

const createGenerationContext = (options) => ({
  ...options,
  edits: [],
  usedComposables: /* @__PURE__ */ new Set(),
  idCounter: 0,
  skipped: [],
  notices: [],
  usesUnref: false,
  usesRenderList: false,
  seenExplicitIds: /* @__PURE__ */ new Set()
});
const createDiscoveryContext = (options) => ({
  ...options,
  watchFiles: /* @__PURE__ */ new Set(),
  providerAliasByPath: /* @__PURE__ */ new Map(),
  providerImports: [],
  encounteredCycle: false
});
const buildGeneratedImports = (options) => {
  const vueImports = [...options.vueImports];
  if (options.usesRenderList) vueImports.push(`renderList as ${RENDER_LIST_ALIAS}`);
  if (options.usesUnref) vueImports.push(`unref as ${SWIFTSEARCH_UNREF_ALIAS}`);
  const composables = [...options.usedComposables].sort().map((composable) => `${composable} as ${options.aliasByComposable.get(composable)}`);
  return [
    vueImports.length ? `import { ${vueImports.join(", ")} } from "vue";` : "",
    composables.length ? `import { ${composables.join(", ")} } from "#imports";` : "",
    ...options.providerImports
  ].filter(Boolean);
};

const emptyAnalysis = (filePath, cyclic = false) => ({
  isProvider: false,
  cyclic,
  skipped: [],
  referencedProps: [],
  watchFiles: [filePath]
});
const hasWidgetCandidates = (children, discovery) => children.some((child) => {
  if (child.type !== NodeTypes.ELEMENT) return false;
  const tag = normalizeAisTag(child.tag);
  if (tag === "AisIndex" || WIDGET_COMPONENTS[tag]) return true;
  const resolved = !tag.startsWith("Ais") && discovery.resolveTag(child.tag);
  if (resolved && resolved.mode !== "server") {
    const analysis = discovery.analyzeChild(resolved.filePath, discovery.visited);
    analysis.watchFiles.forEach((file) => discovery.watchFiles.add(file));
    if (analysis.isProvider || analysis.cyclic) return true;
  }
  return hasWidgetCandidates(child.children, discovery);
});
const readBindings = (descriptor, filePath) => {
  if (!descriptor.script && !descriptor.scriptSetup)
    return { bindings: {}, imports: /* @__PURE__ */ new Set() };
  try {
    const compiled = compileScript(descriptor, { id: filePath });
    const imports = Object.entries(compiled.imports ?? {}).filter(([, binding]) => !binding.isType).map(([name]) => name);
    return { bindings: compiled.bindings ?? {}, imports: new Set(imports) };
  } catch {
    return { bindings: {}, imports: /* @__PURE__ */ new Set() };
  }
};
const buildFactoryModule = (context, entries) => {
  const discovery = context.discovery;
  const entriesBlock = entries.length ? `[
${entries.map((entry) => indent(entry, 2)).join(",\n")}
]` : "[]";
  return [
    ...buildGeneratedImports({
      vueImports: [],
      usesRenderList: context.usesRenderList,
      usesUnref: context.usesUnref,
      usedComposables: context.usedComposables,
      aliasByComposable: context.aliasByComposable,
      providerImports: discovery.providerImports
    }),
    `export const ${SWIFTSEARCH_FACTORY_NAME} = (${SWIFTSEARCH_FACTORY_PROPS}, ${SWIFTSEARCH_FACTORY_PREFIX}) => ${entriesBlock};`
  ].join("\n");
};
const collectProviderGeneration = (source, filePath, options, visited) => {
  if (hasInstantSearchRoot(source) || usesVueInstantSearch(source)) return null;
  const { descriptor, errors } = parse(source, { filename: filePath });
  if (errors.length || !descriptor.template) return null;
  const script = descriptor.script ? { kind: "append", offset: descriptor.script.loc.end.offset } : { kind: "new", lang: descriptor.scriptSetup?.lang };
  const discovery = createDiscoveryContext({
    resolveTag: options.createTagResolver(
      [descriptor.script?.content, descriptor.scriptSetup?.content],
      dirname(filePath)
    ),
    analyzeChild: (childPath, childVisited) => analyzeProviderFile(childPath, options, childVisited),
    visited,
    sourceDir: dirname(filePath)
  });
  const templateAst = parse$1(descriptor.template.content, { comments: false });
  if (!hasWidgetCandidates(templateAst.children, discovery)) {
    return {
      analysis: { ...emptyAnalysis(filePath), watchFiles: [filePath, ...discovery.watchFiles] },
      edits: [],
      notices: [],
      factoryModule: "",
      script
    };
  }
  const { bindings, imports } = readBindings(descriptor, filePath);
  const context = createGenerationContext({
    templateOffset: descriptor.template.loc.start.offset,
    rootIndex: 0,
    aliasByComposable: /* @__PURE__ */ new Map(),
    discovery,
    provider: { bindings, imports, referencedProps: /* @__PURE__ */ new Set() }
  });
  const entries = collectWidgets(templateAst.children, context);
  const hasContent = entries.length > 0 || context.skipped.length > 0;
  return {
    analysis: {
      // A subtree with a circular component reference is dropped by importers
      // entirely. This keeps factory imports acyclic in any transform order.
      isProvider: hasContent && !discovery.encounteredCycle,
      cyclic: discovery.encounteredCycle,
      skipped: context.skipped,
      referencedProps: [...context.provider.referencedProps],
      watchFiles: [filePath, ...discovery.watchFiles]
    },
    edits: context.edits,
    notices: context.notices,
    factoryModule: hasContent ? buildFactoryModule(context, entries) : "",
    script
  };
};
const stampOf = (filePath) => {
  try {
    const stats = statSync(filePath);
    return `${stats.mtimeMs}:${stats.size}`;
  } catch {
    return "missing";
  }
};
const cache = /* @__PURE__ */ new Map();
const getProviderGeneration = (filePath, options, visited, source) => {
  const cached = cache.get(filePath);
  if (cached && (source === void 0 || source === cached.source) && cached.stamps.every(([file, stamp]) => stampOf(file) === stamp)) {
    return cached.generation;
  }
  const selfStamp = stampOf(filePath);
  let text = source;
  if (text === void 0) {
    try {
      text = readFileSync(filePath, "utf-8");
    } catch {
      return null;
    }
  }
  const generation = collectProviderGeneration(
    text,
    filePath,
    options,
    /* @__PURE__ */ new Set([...visited, filePath])
  );
  if (!generation?.analysis.cyclic) {
    const dependencies = (generation?.analysis.watchFiles ?? []).filter(
      (file) => file !== filePath
    );
    cache.set(filePath, {
      source: text,
      generation,
      stamps: [
        [filePath, selfStamp],
        ...dependencies.map((file) => [file, stampOf(file)])
      ]
    });
  }
  return generation;
};
const analyzeProviderFile = (filePath, options, visited) => {
  if (visited.has(filePath)) return emptyAnalysis(filePath, true);
  return getProviderGeneration(filePath, options, visited)?.analysis ?? emptyAnalysis(filePath);
};

const COMPUTED_ALIAS = "__swiftsearchComputed";
const applyEdits = (s, edits) => {
  for (const edit of [...edits].sort((left, right) => left.start - right.start)) {
    if (edit.end !== void 0) {
      s.update(edit.start, edit.end, edit.content);
    } else {
      s.appendLeft(edit.start, edit.content);
    }
  }
};
const toResult = (s, id) => ({
  code: s.toString(),
  map: s.generateMap({ hires: true, source: id, includeContent: true })
});
const aisDeclarativeWidgetsPlugin = (options = {}) => {
  const childWidgetDiscovery = options.childWidgetDiscovery === true;
  const isExcluded = createExclusionCheck(options.exclude);
  const providerOptions = {
    createTagResolver: (scriptContents, importerDir) => createTagResolver(scriptContents, importerDir, options.resolveComponent, isExcluded)
  };
  const dependents = /* @__PURE__ */ new Map();
  return {
    name: "nuxt-swiftsearch:declarative-widgets",
    enforce: "pre",
    transform(code, id) {
      if (id.includes("?") || !id.endsWith(".vue") || isExcluded(id) || usesVueInstantSearch(code)) {
        return;
      }
      const warn = (message) => this.warn(`[nuxt-swiftsearch] ${id}: ${message}`);
      const trackDependencies = (files) => {
        for (const file of files) {
          if (file === id) continue;
          this.addWatchFile(file);
          let fileDependents = dependents.get(file);
          if (!fileDependents) dependents.set(file, fileDependents = /* @__PURE__ */ new Set());
          fileDependents.add(id);
        }
      };
      if (!hasInstantSearchRoot(code)) {
        if (!childWidgetDiscovery) return;
        const generation = getProviderGeneration(id, providerOptions, /* @__PURE__ */ new Set(), code);
        if (!generation) return;
        generation.notices.forEach(warn);
        for (const skipped of generation.analysis.skipped) {
          warn(`skipped <${skipped.tag}> \u2014 ${skipped.reason}.`);
        }
        if (!generation.factoryModule) return;
        trackDependencies(generation.analysis.watchFiles);
        const s2 = new MagicString(code);
        applyEdits(s2, generation.edits);
        if (generation.script.kind === "append") {
          s2.appendLeft(generation.script.offset, `
${generation.factoryModule}
`);
        } else {
          const langAttr = generation.script.lang ? ` lang="${generation.script.lang}"` : "";
          s2.append(`
<script${langAttr}>
${generation.factoryModule}
<\/script>
`);
        }
        return toResult(s2, id);
      }
      const { descriptor, errors } = parse(code, { filename: id });
      if (errors.length || !descriptor.template) return;
      const template = descriptor.template;
      const instantSearchNodes = findInstantSearchRoots(
        parse$1(template.content, { comments: false }).children
      );
      if (!instantSearchNodes.length) return;
      const discovery = childWidgetDiscovery ? createDiscoveryContext({
        resolveTag: providerOptions.createTagResolver(
          [descriptor.script?.content, descriptor.scriptSetup?.content],
          dirname(id)
        ),
        analyzeChild: (filePath, visited) => analyzeProviderFile(filePath, providerOptions, visited),
        visited: /* @__PURE__ */ new Set([id]),
        sourceDir: dirname(id)
      }) : void 0;
      const aliasByComposable = /* @__PURE__ */ new Map();
      const usedComposables = /* @__PURE__ */ new Set();
      const edits = [];
      const scriptStatements = [];
      let usesUnref = false;
      let usesRenderList = false;
      instantSearchNodes.forEach((instantSearchNode, index) => {
        const rootIndex = index + 1;
        if (hasWidgetsProp(instantSearchNode)) return;
        const unscannableTags = collectUnscannableComponentTags(
          instantSearchNode.children,
          discovery?.resolveTag
        );
        if (unscannableTags.length) {
          const enableHint = childWidgetDiscovery ? "" : " Enable the `swiftsearch.childWidgetDiscovery` module option to auto-discover widgets in resolvable child components.";
          warn(
            `<${unscannableTags.join(">, <")}> inside <AisInstantSearch> cannot be scanned by the declarative transform \u2014 widgets rendered inside it are not auto-discovered. If it renders Ais components, declare their widgets in this file (or switch this root to the manual :widgets prop).${enableHint}`
          );
        }
        const context = createGenerationContext({
          templateOffset: template.loc.start.offset,
          rootIndex,
          aliasByComposable,
          discovery
        });
        const widgetExpressions = collectWidgets(instantSearchNode.children, context);
        context.notices.forEach(warn);
        for (const skipped of context.skipped) {
          warn(
            `skipped <${skipped.tag}> \u2014 ${skipped.reason}. Its component will throw "Connector for component ... not found" at runtime. Other widgets in this <AisInstantSearch> were still generated; restructure the template or switch this root to the manual :widgets prop.`
          );
        }
        const insertIndex = getTagAttributeInsertIndex(
          instantSearchNode,
          template.loc.start.offset
        );
        if (!widgetExpressions.length || insertIndex === null) return;
        const widgetsBinding = `__swiftsearchWidgets${rootIndex}`;
        edits.push(...context.edits, {
          start: insertIndex,
          content: ` :widgets="${widgetsBinding}"`
        });
        context.usedComposables.forEach((composable) => usedComposables.add(composable));
        usesUnref ||= context.usesUnref;
        usesRenderList ||= context.usesRenderList;
        const widgetsArray = widgetExpressions.map((expression) => indent(expression, 4)).join(",\n");
        scriptStatements.push(
          `const ${widgetsBinding} = ${COMPUTED_ALIAS}(() => [
${widgetsArray}
]);`
        );
      });
      if (!scriptStatements.length) return;
      if (discovery) trackDependencies(discovery.watchFiles);
      const generatedScript = [
        ...buildGeneratedImports({
          vueImports: [`computed as ${COMPUTED_ALIAS}`],
          usesRenderList,
          usesUnref,
          usedComposables,
          aliasByComposable,
          providerImports: discovery?.providerImports ?? []
        }),
        ...scriptStatements
      ].join("\n");
      const s = new MagicString(code);
      applyEdits(s, edits);
      if (descriptor.scriptSetup) {
        s.appendLeft(descriptor.scriptSetup.loc.end.offset, `
${generatedScript}
`);
      } else {
        s.append(`
<script setup lang="ts">
${generatedScript}
<\/script>
`);
      }
      return toResult(s, id);
    },
    // The output of a root or provider module embeds the analysis of its
    // children. When a child file changes, those modules must transform again.
    // The provider cache detects the change itself, through file stamps.
    hotUpdate({ file, modules }) {
      const fileDependents = dependents.get(file);
      if (!fileDependents?.size) return;
      const extraModules = [];
      for (const dependentId of fileDependents) {
        const module = this.environment.moduleGraph.getModuleById(dependentId);
        if (module) extraModules.push(module);
      }
      return extraModules.length ? [...modules, ...extraModules] : void 0;
    }
  };
};

const applyTypedComponentDeclarations = (components, componentsDir, fileExists = existsSync) => {
  for (const component of components) {
    if (!component.filePath.startsWith(componentsDir) || !component.filePath.endsWith(".vue")) {
      continue;
    }
    const declarationPath = `${component.filePath}.d.ts`;
    if (fileExists(declarationPath)) {
      component.declarationPath = declarationPath;
    }
  }
};

const module$1 = defineNuxtModule({
  meta: {
    name: "@atoms-studio/nuxt-swiftsearch",
    configKey: "swiftsearch"
  },
  // Default configuration options of the Nuxt module
  defaults: {
    childWidgetDiscovery: false
  },
  setup(options, nuxt) {
    assertNuxtCompatibility({ nuxt: ">=4.0.0" }, nuxt);
    const resolver = createResolver(import.meta.url);
    const componentRegistry = /* @__PURE__ */ new Map();
    if (options.childWidgetDiscovery) {
      nuxt.hook("components:extend", (components) => {
        componentRegistry.clear();
        for (const component of components) {
          if (typeof component === "object" && "pascalName" in component && component.filePath) {
            componentRegistry.set(component.pascalName, {
              filePath: component.filePath,
              mode: component.mode ?? "all"
            });
          }
        }
      });
    }
    addVitePlugin(
      () => aisDeclarativeWidgetsPlugin({
        childWidgetDiscovery: options.childWidgetDiscovery,
        resolveComponent: (name) => componentRegistry.get(name),
        exclude: [resolver.resolve("./runtime")]
      })
    );
    addImportsDir([resolver.resolve("./runtime/utils")]);
    const composables = [
      "useAisAutocomplete",
      "useAisBreadcrumb",
      "useAisClearRefinements",
      "useAisConfigure",
      "useAisConfigureRelatedItems",
      "useAisCurrentRefinements",
      "useAisDynamicWidgets",
      "useAisHierarchicalMenu",
      "useAisHits",
      "useAisHitsPerPage",
      "useAisIndex",
      "useAisInfiniteHits",
      "useAisInfiniteHitsStatefulCache",
      "useAisMenu",
      "useAisNumericMenu",
      "useAisPagination",
      "useAisPoweredBy",
      "useAisQueryRuleContext",
      "useAisQueryRuleCustomData",
      "useAisRangeInput",
      "useAisRatingMenu",
      "useAisRefinementList",
      "useAisRelevantSort",
      "useAisRouter",
      "useAisSearchBox",
      "useAisSortBy",
      "useAisStatefulCache",
      "useAisStats",
      "useAisToggleRefinement",
      "useAisVoiceSearch",
      "useAisWidget",
      "useInstantSearch"
    ];
    for (const name of composables) {
      addImports({
        name,
        from: resolver.resolve(`runtime/composables/${name}`)
      });
    }
    const componentsDir = resolver.resolve("./runtime/components");
    addComponentsDir({
      path: componentsDir,
      prefix: "Ais"
    });
    nuxt.hook("components:extend", (components) => {
      applyTypedComponentDeclarations(components, componentsDir);
    });
    nuxt.options.vite ??= {};
    nuxt.options.vite.optimizeDeps ??= {};
    nuxt.options.vite.optimizeDeps.include ??= [];
    nuxt.options.vite.optimizeDeps.include.push(
      ...["algoliasearch-helper", "@algolia/events", "hogan.js", "qs", "@vercel/oidc", "react"]
    );
  }
});

export { module$1 as default };
