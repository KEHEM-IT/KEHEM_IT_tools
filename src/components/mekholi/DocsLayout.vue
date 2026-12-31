<script setup lang="ts">
import DocsShell from '@/components/docs/DocsShell.vue'
import { mekholiDocs } from '@/config/mekholi/docs'
import '@/styles/mekholi/fonts.css'
import '@/styles/mekholi/theme.css'
</script>

<template>
  <DocsShell :config="mekholiDocs" />
</template>
