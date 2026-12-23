/**
 * Syntax highlighting for documentation code blocks, powered by Shiki.
 *
 * Shiki uses the same TextMate grammars as VS Code. Grammars are loaded lazily,
 * one language at a time, the first time a page shows that language, so a page
 * only downloads the grammars it uses. Until a grammar arrives, the snippet shows
 * as plain escaped text and re-renders in colour (see `highlightVersion`).
 *
 * Tokens carry a light and a dark colour (see THEMES); the docs stylesheet shows
 * the one that matches the active theme.
 */
import { ref } from 'vue'
import { createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import githubDark from 'shiki/themes/github-dark-default.mjs'
import githubLight from 'shiki/themes/github-light.mjs'

/**
 * Both palettes are emitted as CSS variables (`--shiki-light`, `--shiki-dark`),
 * and the stylesheet picks one from the active docs theme.
 */
const THEMES = { light: 'github-light', dark: 'github-dark-default' } as const

/** Lazy grammar loaders, one per language the docs use. */
const LOADERS = {
  bash: () => import('shiki/langs/bash.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  php: () => import('shiki/langs/php.mjs'),
  python: () => import('shiki/langs/python.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
  xml: () => import('shiki/langs/xml.mjs'),
  yaml: () => import('shiki/langs/yaml.mjs'),
} as const

type GrammarId = keyof typeof LOADERS

/**
 * Docs language id -> grammar. JavaScript uses the TypeScript grammar, which
 * covers it and avoids shipping a second, near-identical grammar.
 */
const GRAMMAR: Record<string, GrammarId> = { javascript: 'typescript' }

/** Bumped when a grammar finishes loading, so components re-render in colour. */
export const highlightVersion = ref(0)

let hl: HighlighterCore | null = null
let creating: Promise<HighlighterCore> | null = null
const loaded = new Set<GrammarId>()
const failed = new Set<GrammarId>()
const pending = new Map<GrammarId, Promise<void>>()

function getHighlighter(): Promise<HighlighterCore> {
  creating ??= createHighlighterCore({
    themes: [githubLight, githubDark],
    langs: [],
    engine: createJavaScriptRegexEngine(),
  }).then((created) => (hl = created))
  return creating
}

function isGrammarId(id: string): id is GrammarId {
  return Object.hasOwn(LOADERS, id)
}

/** Grammar that will highlight this snippet, or null for plain text. */
export function grammarFor(source: string, language?: string): GrammarId | null {
  const requested = language ? (GRAMMAR[language] ?? language) : undefined
  if (requested && isGrammarId(requested)) return requested
  const detected = GRAMMAR[detectLanguage(source)] ?? detectLanguage(source)
  return isGrammarId(detected) ? detected : null
}

/** Load a grammar (once). Resolves when it is ready or has failed. */
export function ensureGrammar(id: GrammarId): Promise<void> {
  if (loaded.has(id) || failed.has(id)) return Promise.resolve()
  let job = pending.get(id)
  if (!job) {
    job = (async () => {
      const highlighter = await getHighlighter()
      const mod = await LOADERS[id]()
      await highlighter.loadLanguage(mod.default)
      loaded.add(id)
      highlightVersion.value++
    })()
      .catch(() => {
        failed.add(id)
      })
      .finally(() => pending.delete(id))
    pending.set(id, job)
  }
  return job
}

/** True when the snippet's grammar is loaded, or will never load. */
export function isSettled(source: string, language?: string): boolean {
  const id = grammarFor(source, language)
  return id === null || loaded.has(id) || failed.has(id)
}

const SHELL_START =
  /^(?:npm|pnpm|yarn|npx|cd|git|node|curl|composer|pip|wp|python -m|export|mkdir)\b/
const SHELL_LINE = /(?:^|\n)(?:npm|pnpm|yarn|npx|cd|git|node|curl|composer|pip|wp)\s/m
const PY_START = /^(?:from\s+\w+\s+import|import\s+\w+|def\s|class\s|@\w+\.route)/
const PHP_START = /^(?:<\?php|<\?=|declare\(strict_types)/
const TAG_START = /^<\/?(?:template|script|style|[a-z][\w-]*)[\s>/]/i
const CSS_START = /^(?::root|@media|@keyframes|\.[\w-]|#[\w-]+)[^{]*\{/
const TS_HINT =
  /(?:^|\n)\s*(?:import type|interface\s+\w+|type\s+\w+\s*=)|\b(?:string|number|boolean)\b\s*[;=)]|<\w+Element>|as\s+\w+\[\]/
const YAML_HINT = /^(?:\s*#.*\n)?[\w-]+:\s+\S/m

/**
 * Best-effort language detection for snippets without an explicit language.
 * The docs only contain a handful of snippet shapes, so a short ordered set of
 * heuristics is more predictable than the full auto-detect bundle.
 */
export function detectLanguage(source: string): string {
  const value = source.trim()
  if (!value) return 'plaintext'

  if (PHP_START.test(value)) return 'php'
  if (TAG_START.test(value) || /^<!doctype/i.test(value)) {
    return 'xml'
  }
  if (SHELL_START.test(value) || SHELL_LINE.test(value)) return 'bash'
  if (PY_START.test(value) || /^from\s+\w+\s+import\s/m.test(value)) return 'python'
  if (CSS_START.test(value) || /@media[^{]*\{|--[\w-]+:\s/.test(value)) return 'css'
  if (TS_HINT.test(value)) return 'typescript'
  if (/^[{[]/.test(value) && /"[^"]*"\s*:/.test(value)) return 'json'
  if (YAML_HINT.test(value) && !/[;{}]/.test(value)) return 'yaml'
  if (/\[\/?visual_weaver|wp-content\/|\[System\.|Add-Type/.test(value)) return 'plaintext'
  return 'javascript'
}

/**
 * Highlight a snippet into inline-styled HTML (tokens and `<br>` line breaks,
 * without an outer `<pre>`). Starts loading the grammar if needed and returns
 * escaped plain text until it is ready.
 */
export function highlightCode(source: string, language?: string): string {
  const code = source.replace(/\n$/, '')
  const id = grammarFor(code, language)
  if (id === null) return escapeHtml(code)
  if (!loaded.has(id)) {
    void ensureGrammar(id)
    return escapeHtml(code)
  }
  try {
    return hl!.codeToHtml(code, {
      lang: id,
      themes: THEMES,
      defaultColor: false,
      structure: 'inline',
    })
  } catch {
    return escapeHtml(code)
  }
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
