<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { highlightCode, highlightVersion } from '@/utils/codeTheme'
import { iconClass } from '@/utils/icons'

export interface CodeTab {
  label: string
  icon?: string
  code: string
  /** Language id (e.g. bash, typescript); auto-detected when omitted. */
  lang?: string
}

const props = defineProps<{
  tabs: CodeTab[]
  /** Shared accessible name for the tab list, e.g. "Package manager". */
  label?: string
}>()

const active = ref(0)

watch(
  () => props.tabs,
  () => {
    active.value = 0
  },
)

const highlighted = computed(() => {
  // Read the version so the snippet re-renders in colour once its grammar loads.
  void highlightVersion.value
  const tab = props.tabs[active.value]
  if (!tab) return ''
  return highlightCode(tab.code, tab.lang)
})

const copied = ref(false)

function copy() {
  const text = props.tabs[active.value]?.code ?? ''
  if (!navigator.clipboard?.writeText) return
  navigator.clipboard.writeText(text).then(
    () => {
      copied.value = true
      window.setTimeout(() => (copied.value = false), 1600)
    },
    () => {
      /* Clipboard blocked (insecure origin or denied permission). */
    },
  )
}

function step(direction: 1 | -1) {
  active.value = (active.value + direction + props.tabs.length) % props.tabs.length
}
</script>

<template>
  <div class="code-tabs">
    <div class="code-tabs-head" role="tablist" :aria-label="label ?? 'Code examples'">
      <button
        v-for="(tab, index) in tabs"
        :key="tab.label"
        type="button"
        role="tab"
        :aria-selected="active === index"
        :tabindex="active === index ? 0 : -1"
        @click="active = index"
        @keydown.right.prevent="step(1)"
        @keydown.left.prevent="step(-1)"
      >
        <i v-if="tab.icon" :class="iconClass(tab.icon)" aria-hidden="true"></i>
        {{ tab.label }}
      </button>
      <span style="flex: 1" />
      <button
        type="button"
        class="code-tabs-copy"
        :aria-label="copied ? 'Copied' : 'Copy code'"
        :title="copied ? 'Copied' : 'Copy'"
        @click="copy"
      >
        <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i>
        <span v-if="copied">Copied</span>
      </button>
    </div>
    <div class="code-tabs-body" role="tabpanel">
      <pre><code class="code-hl" v-html="highlighted"></code></pre>
    </div>
  </div>
</template>
