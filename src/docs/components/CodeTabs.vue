<script setup lang="ts">
import { ref, watch } from 'vue'

export interface CodeTab {
  label: string
  icon?: string
  code: string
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
        @keydown.right.prevent="active = (index + 1) % tabs.length"
        @keydown.left.prevent="active = (index - 1 + tabs.length) % tabs.length"
      >
        <i v-if="tab.icon" :class="`fa-solid fa-${tab.icon}`" aria-hidden="true"></i>
        {{ tab.label }}
      </button>
      <span style="flex: 1" />
      <button
        type="button"
        :aria-label="copied ? 'Copied' : 'Copy code'"
        :title="copied ? 'Copied' : 'Copy'"
        @click="copy"
      >
        <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i>
        {{ copied ? 'Copied' : '' }}
      </button>
    </div>
    <div class="code-tabs-body">
      <pre><code>{{ tabs[active]?.code }}</code></pre>
    </div>
  </div>
</template>
