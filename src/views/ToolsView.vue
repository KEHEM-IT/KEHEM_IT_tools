<script setup lang="ts">
import { ref } from 'vue'

interface Tool {
  name: string
  description: string
}

const tools = ref<Tool[]>([])
</script>

<template>
  <section>
    <h1>Tools</h1>
    <p v-if="tools.length === 0">No tools registered yet.</p>
    <ul v-else>
      <li v-for="tool in tools" :key="tool.name">
        <strong>{{ tool.name }}</strong> — {{ tool.description }}
      </li>
    </ul>
  </section>
</template>
