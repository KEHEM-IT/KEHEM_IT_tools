<script setup lang="ts">
import PlaygroundStage from '@/components/visual_weaver/PlaygroundStage.vue'
import PlaygroundPanel from '@/components/visual_weaver/PlaygroundPanel.vue'
</script>

<template>
  <header>
    <p class="docs-eyebrow">Getting started</p>
    <h1>Playground</h1>
    <p class="docs-lead">
      A live editor wired to a settings panel. Structural options rebuild the editor with your draft
      kept in place; the rest update the running instance through <code>setOptions()</code>. The
      snippet below is exactly what produced it.
    </p>
  </header>

  <PlaygroundStage wide>
    <template #panel>
      <PlaygroundPanel />
    </template>
  </PlaygroundStage>
</template>
