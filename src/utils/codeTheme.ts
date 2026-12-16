/**
 * Syntax highlighting for documentation code blocks.
 *
 * highlight.js provides the token grammar; the colour palette lives in CSS
 * variables (`src/styles/visual_weaver/theme.css`, `.hljs-*`) so the same markup reads correctly
 * in the light and dark docs themes.
 */
import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import php from 'highlight.js/lib/languages/php'
import plaintext from 'highlight.js/lib/languages/plaintext'
import python from 'highlight.js/lib/languages/python'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('css', css)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('php', php)
hljs.registerLanguage('plaintext', plaintext)
hljs.registerLanguage('python', python)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('yaml', yaml)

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
  if (TAG_START.test(value) || /^<!doctype/i.test(value) || /<[a-z][\w-]*[\s>]/i.test(value)) {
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

/** Highlight a snippet, falling back to escaped plain text. */
export function highlightCode(source: string, language?: string): string {
  const code = source.replace(/\n$/, '')
  const lang = language && hljs.getLanguage(language) ? language : detectLanguage(code)
  try {
    return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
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
