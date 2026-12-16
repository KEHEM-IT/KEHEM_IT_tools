<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlightCode } from '@/utils/codeTheme'

const props = withDefaults(
  defineProps<{
    code: string
    /** highlight.js language id. */
    lang?: string
  }>(),
  { lang: 'bash' },
)

const html = computed(() => highlightCode(props.code, props.lang))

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
  <pre class="code-block"><code class="hljs" v-html="html"></code><button
      type="button"
      class="copy-btn"
      :class="{ 'is-copied': copied }"
      :aria-label="copied ? 'Copied' : 'Copy code'"
      @click="copy"
    ><i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'" aria-hidden="true"></i><span>{{ copied ? 'Copied' : 'Copy' }}</span></button></pre>
</template>
