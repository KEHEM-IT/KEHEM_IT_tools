<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlightCode, highlightVersion } from '@/utils/codeTheme'

const props = withDefaults(
  defineProps<{
    code: string
    /** Language id (e.g. bash, typescript). */
    lang?: string
  }>(),
  { lang: 'bash' },
)

const html = computed(() => {
  // Read the version so the block re-renders in colour once its grammar loads.
  void highlightVersion.value
  return highlightCode(props.code, props.lang)
})

const copied = ref(false)

function copy() {
  if (!navigator.clipboard?.writeText) return
  navigator.clipboard.writeText(props.code).then(
    () => {
      copied.value = true
      window.setTimeout(() => (copied.value = false), 1600)
    },
    () => {
      /* Clipboard blocked — nothing to show. */
    },
  )
}
</script>

<template>
  <pre class="code-block"><code class="code-hl" v-html="html"></code><button
      type="button"
      class="copy-btn"
      :class="{ 'is-copied': copied }"
      :aria-label="copied ? 'Copied' : 'Copy code'"
      @click="copy"
    ><i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i><span>{{ copied ? 'Copied' : 'Copy' }}</span></button></pre>
</template>
