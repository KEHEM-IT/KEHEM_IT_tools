<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * The one-liner install command of a tool, with a copy button.
 * Renders inside a hero badge/lead surface; styled by `.docs-install*` in styles/docs.css.
 */
const props = defineProps<{ command: string }>()

const copied = ref(false)
let timer: number | undefined

const label = computed(() => (copied.value ? 'Copied' : 'Copy'))

function copy() {
  if (!navigator.clipboard?.writeText) return
  navigator.clipboard.writeText(props.command).then(
    () => {
      copied.value = true
      window.clearTimeout(timer)
      timer = window.setTimeout(() => (copied.value = false), 1600)
    },
    () => {
      /* Clipboard blocked (insecure origin or denied permission). */
    },
  )
}
</script>

<template>
  <div class="docs-install" data-ke-island>
    <code class="docs-install-cmd">
      <span class="docs-install-prompt" aria-hidden="true">$</span>{{ command }}
    </code>
    <button
      type="button"
      class="docs-install-copy"
      :class="{ 'is-copied': copied }"
      :aria-label="copied ? 'Copied' : `Copy ${command}`"
      :title="label"
      @click="copy"
    >
      <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i>
      {{ label }}
    </button>
  </div>
</template>
