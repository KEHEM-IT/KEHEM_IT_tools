/**
 * Playground state for the Visual Weaver editor.
 *
 * Visual Weaver distinguishes two kinds of option:
 *
 *  - **Structural** — `variant`, toolbar layout (`mode`), the math row, the footer
 *    (word count) and the object/resize controls. These are baked into the DOM when
 *    the instance is constructed, and `setOptions()` does not know about them, so
 *    changing one has to rebuild the instance. The draft is carried across.
 *  - **Live** — `height`, `placeholder`, `readonly` and `theme`, which `setOptions()`
 *    applies to the running instance without losing the caret.
 *
 * Everything the playground page and its panel need lives here so the page stays a
 * template, and so another tool page can reuse the same wiring.
 */
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  shallowRef,
  watch,
} from 'vue'
import type { InjectionKey } from 'vue'
import VisualWeaver from 'visual-weaver'
import katex from 'katex'
import { theme as siteTheme } from '@/composables/useTheme'

export type PlaygroundVariant = 'full' | 'lite'
export type PlaygroundMode = 'top' | 'floating' | 'both'
export type PlaygroundTheme = 'auto' | 'light' | 'dark'
export type PlaygroundOutputTab = 'html' | 'preview' | 'options'

/** Every tool the Full build can render, in toolbar order. */
export const PLAYGROUND_TOOLS = [
  'undo',
  'redo',
  'style',
  'font',
  'fontsize',
  'color',
  'bold',
  'italic',
  'underline',
  'strikethrough',
  'subscript',
  'superscript',
  'reference',
  'clear',
  'align',
  'ul',
  'ol',
  'indent',
  'outdent',
  'link',
  'image',
  'video',
  'table',
  'hr',
  'blockquote',
  'code',
  'codeview',
  'fullscreen',
] as const

export const PLAYGROUND_STARTER = `<h2>Visual Weaver playground</h2>
<p>Select a word and try the <strong>floating toolbar</strong>. The top toolbar carries the rest of the tools.</p>
<ul>
  <li>Bold, italic, underline, colours and styles</li>
  <li>Tables, images, video embeds and citations</li>
  <li>HTML source view and fullscreen</li>
</ul>`

/**
 * Visual Weaver paints the placeholder with `.visual-weaver-editable:empty::before`,
 * so an emptied editor needs a genuinely empty body — a `<p><br></p>` would hide it.
 */
export const EMPTY_CONTENT = ''

export function useVisualWeaverPlayground() {
  const mountEl = ref<HTMLElement | null>(null)
  const editor = shallowRef<VisualWeaver | null>(null)
  /** Bumped whenever the instance is rebuilt, so option watchers re-run on demand. */
  const instance = ref(0)

  /* --------------------------------------------------------------- options */

  const variant = ref<PlaygroundVariant>('full')
  /** Two independent switches: the pinned toolbar and the one that follows the selection. */
  const topToolbar = ref(true)
  const floatingToolbar = ref(true)
  const editorTheme = ref<PlaygroundTheme>('auto')
  const height = ref(300)
  const placeholder = ref('Write something…')
  const readonly = ref(false)
  /** Math is off by default in Visual Weaver; the switch turns it on. */
  const math = ref(false)
  const wordCount = ref(true)
  const codeView = ref(true)
  const fullscreen = ref(true)
  const objectControls = ref(true)
  const resize = ref(true)

  /** Visual Weaver only knows `top` / `floating` / `both`; map the two switches onto it. */
  const mode = computed<PlaygroundMode>(() => {
    if (topToolbar.value && floatingToolbar.value) return 'both'
    if (floatingToolbar.value) return 'floating'
    return 'top'
  })

  /** What the editor is actually showing, for the stage chips. */
  const modeLabel = computed(() => {
    if (topToolbar.value && floatingToolbar.value) return 'both toolbars'
    if (floatingToolbar.value) return 'floating only'
    if (topToolbar.value) return 'top only'
    return 'no toolbar'
  })

  /** `mode: 'top'` still renders a top toolbar, so "nothing" needs the tools stripped too. */
  const noToolbars = computed(() => !topToolbar.value && !floatingToolbar.value)

  function setToolbarMode(next: PlaygroundMode) {
    topToolbar.value = next !== 'floating'
    floatingToolbar.value = next !== 'top'
  }

  const resolvedTheme = computed<'light' | 'dark'>(() =>
    editorTheme.value === 'auto' ? siteTheme.value : editorTheme.value,
  )

  /* ------------------------------------------------------------------ tools */

  const enabledTools = ref<Set<string>>(new Set(PLAYGROUND_TOOLS))

  const disabledTools = computed(() =>
    PLAYGROUND_TOOLS.filter((tool) => !enabledTools.value.has(tool)),
  )

  function toggleTool(tool: string, on: boolean) {
    const next = new Set(enabledTools.value)
    if (on) next.add(tool)
    else next.delete(tool)
    enabledTools.value = next
  }

  function bulkTools(on: boolean) {
    enabledTools.value = new Set(on ? PLAYGROUND_TOOLS : [])
  }

  /* ----------------------------------------------------------------- output */

  const html = ref(PLAYGROUND_STARTER)
  const text = ref('')
  const outputTab = ref<PlaygroundOutputTab>('html')
  const copied = ref(false)
  const starter = PLAYGROUND_STARTER

  /* ----------------------------------------------------------- the instance */

  function createEditor() {
    if (!mountEl.value) return
    editor.value?.destroy()
    editor.value = new VisualWeaver(mountEl.value, {
      variant: variant.value,
      mode: mode.value,
      theme: resolvedTheme.value,
      height: height.value,
      placeholder: placeholder.value,
      readonly: readonly.value,
      // KaTeX is bundled, so no CDN script is needed for the live preview.
      math: math.value,
      mathRenderer: katex.renderToString as never,
      wordCount: wordCount.value,
      codeView: codeView.value,
      fullscreen: fullscreen.value,
      objectControls: objectControls.value,
      resize: resize.value,
      // With both switches off, disabling the tools removes the toolbars entirely.
      disabledTools: (noToolbars.value ? PLAYGROUND_TOOLS : disabledTools.value) as never,
      value: html.value,
      onChange(nextHtml, nextText) {
        // Keep the draft, but store an emptied body as '' so the placeholder can return.
        html.value = nextText.trim() ? nextHtml : EMPTY_CONTENT
        text.value = nextText
      },
      onReady(next) {
        text.value = next.getText()
      },
    })
    instance.value += 1
  }

  onMounted(createEditor)

  onBeforeUnmount(() => {
    editor.value?.destroy()
    editor.value = null
  })

  /* ------------------------------------------------------- option settling */

  /** Structural: the variant and the math row change the toolbar markup. */
  watch([variant, math], async () => {
    await nextTick()
    createEditor()
  })

  /** Structural: the toolbar layout is built once, so the switches rebuild. */
  watch([topToolbar, floatingToolbar], async () => {
    await nextTick()
    createEditor()
  })

  /** Structural: the buttons themselves are built once. */
  watch(
    disabledTools,
    async () => {
      await nextTick()
      createEditor()
    },
    { deep: true },
  )

  /** Structural: footer, code view, fullscreen, object controls and the resize grip. */
  watch([wordCount, codeView, fullscreen, objectControls, resize], async () => {
    await nextTick()
    createEditor()
  })

  /** Live: applied to the running instance, caret preserved. */
  watch(
    [height, placeholder, readonly, instance],
    () => {
      editor.value?.setOptions({
        height: height.value,
        placeholder: placeholder.value,
        readonly: readonly.value,
      })
    },
    { flush: 'post' },
  )

  /** Live: the editor theme follows the resolved theme (site theme when set to auto). */
  watch(
    resolvedTheme,
    (next) => {
      editor.value?.setOptions({ theme: next })
    },
    { flush: 'post' },
  )

  /* ---------------------------------------------------------------- actions */

  async function copyHtml() {
    if (!navigator.clipboard?.writeText) return
    await navigator.clipboard.writeText(html.value).catch(() => {})
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1600)
  }

  function reset() {
    html.value = starter
    createEditor()
  }

  function clearAll() {
    html.value = EMPTY_CONTENT
    createEditor()
    void nextTick(() => editor.value?.focus())
  }

  function focus() {
    editor.value?.focus()
  }

  const stats = computed(() => {
    const words = text.value.trim() ? text.value.trim().split(/\s+/).length : 0
    return { words, chars: text.value.length }
  })

  /** The exact configuration that produced the running editor. */
  const optionsSnippet = computed(() => {
    const lines = [
      `variant: '${variant.value}'`,
      `mode: '${mode.value}'`,
      `theme: '${resolvedTheme.value}'`,
      `height: ${height.value}`,
      `placeholder: '${placeholder.value}'`,
    ]
    if (math.value) lines.push('math: true', 'mathRenderer: katex.renderToString')
    if (noToolbars.value) lines.push('disabledTools: [/* every tool */]')
    if (readonly.value) lines.push('readonly: true')
    if (!wordCount.value) lines.push('wordCount: false')
    if (!codeView.value) lines.push('codeView: false')
    if (!fullscreen.value) lines.push('fullscreen: false')
    if (!objectControls.value) lines.push('objectControls: false')
    if (!resize.value) lines.push('resize: false')
    if (disabledTools.value.length) {
      lines.push(`disabledTools: [${disabledTools.value.map((tool) => `'${tool}'`).join(', ')}]`)
    }
    return `new VisualWeaver('#article', {\n  ${lines.join(',\n  ')}\n})`
  })

  return {
    // refs
    mountEl,
    editor,
    variant,
    topToolbar,
    floatingToolbar,
    editorTheme,
    height,
    placeholder,
    readonly,
    math,
    wordCount,
    codeView,
    fullscreen,
    objectControls,
    resize,
    html,
    text,
    outputTab,
    copied,
    enabledTools,
    // derived
    mode,
    modeLabel,
    noToolbars,
    resolvedTheme,
    disabledTools,
    stats,
    optionsSnippet,
    starter,
    allTools: PLAYGROUND_TOOLS,
    // actions
    setToolbarMode,
    toggleTool,
    bulkTools,
    copyHtml,
    reset,
    clearAll,
    focus,
  }
}

/** Everything the live editor exposes; the stage provides it, the panel injects it. */
export type VisualWeaverPlayground = ReturnType<typeof useVisualWeaverPlayground>

export const PLAYGROUND_KEY: InjectionKey<VisualWeaverPlayground> = Symbol(
  'visual-weaver-playground',
)

/**
 * Run the composable for the current tree and hand it down. {@link PlaygroundStage}
 * calls this so its `panel` slot — and any other child — drives the same instance.
 */
export function provideVisualWeaverPlayground() {
  const state = useVisualWeaverPlayground()
  provide(PLAYGROUND_KEY, state)
  return state
}

/** Read the state a parent {@link PlaygroundStage} provided. */
export function useVisualWeaverPlaygroundContext() {
  const state = inject(PLAYGROUND_KEY, null)
  if (!state) {
    throw new Error('useVisualWeaverPlaygroundContext() needs a <PlaygroundStage> above it.')
  }
  return state
}
