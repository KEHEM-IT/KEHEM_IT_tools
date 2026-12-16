<script setup lang="ts">
import DocsShell from '@/components/docs/DocsShell.vue'
import { visualWeaverDocs } from '@/config/visual_weaver/docs'
import '@/styles/visual_weaver/theme.css'
</script>

<template>
  <DocsShell :config="visualWeaverDocs" />
</template>
