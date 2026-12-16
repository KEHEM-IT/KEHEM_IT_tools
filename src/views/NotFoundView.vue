<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section>
    <h1>404 — Not Found</h1>
    <p>The page you requested does not exist.</p>
    <RouterLink :to="{ name: 'home' }">Go home</RouterLink>
  </section>
</template>
