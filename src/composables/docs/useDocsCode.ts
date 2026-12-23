/**
 * Post-render decoration for documentation pages.
 *
 * Pages write code as plain `<pre><code>{{ snippet }}</code></pre>` so the markup
 * stays readable in the source file. After the page renders, this walks the code
 * blocks that are not already handled by `CodeTabs` / `CodeBlock` or a container
 * marked `data-ke-code-skip`, and:
 *
 *   1. highlights the text in place with Shiki (language auto-detected), and
 *   2. appends a copy button.
 *
 * Idempotent: a block that has been decorated is skipped on the next call.
 */
import { ensureGrammar, grammarFor, highlightCode, isSettled } from '@/utils/codeTheme'

/**
 * Containers whose code blocks style, highlight and copy themselves. Tools add
 * `data-ke-code-skip` to any other container that brings its own copy button.
 */
const SELF_DECORATED = ['[data-ke-code-skip]', '.code-tabs', '.code-block']

function copyCode(button: HTMLElement) {
  const pre = button.closest('pre')
  const source = pre?.querySelector('code')?.textContent ?? ''
  const label = button.querySelector('span')

  const done = () => {
    if (!label) return
    button.classList.add('is-copied')
    label.textContent = 'Copied'
    window.setTimeout(() => {
      button.classList.remove('is-copied')
      label.textContent = 'Copy'
    }, 1600)
  }

  if (!navigator.clipboard?.writeText) return
  navigator.clipboard.writeText(source).then(done, () => {
    /* Clipboard blocked (insecure origin or denied permission) — nothing to show. */
  })
}

/** Highlight and add a copy button to every eligible `<pre>` in the page. */
export function decorateCodeBlocks(root: ParentNode = document) {
  const content = root.querySelector<HTMLElement>('.docs-page')
  if (!content) return

  for (const pre of Array.from(content.querySelectorAll<HTMLElement>('pre'))) {
    if (SELF_DECORATED.some((selector) => pre.closest(selector))) continue

    const code = pre.querySelector('code')
    if (code && !code.dataset.highlighted) {
      const source = code.textContent ?? ''
      if (!isSettled(source)) {
        // Grammar still loading: show the text now, colour it when it arrives.
        const id = grammarFor(source)
        if (id) void ensureGrammar(id).then(() => decorateCodeBlocks(root))
      } else {
        code.innerHTML = highlightCode(source)
        code.dataset.highlighted = 'true'
      }
      code.classList.add('code-hl')
    }

    if (pre.querySelector('.copy-btn')) continue

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-btn'
    button.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i><span>Copy</span>'
    button.addEventListener('click', () => copyCode(button))
    pre.appendChild(button)
  }
}
