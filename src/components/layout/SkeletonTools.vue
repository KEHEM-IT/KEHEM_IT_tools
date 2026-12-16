<template>
  <section class="sk-tools" aria-hidden="true">
    <div class="sk sk-title" />
    <div class="sk sk-sub" />
    <div class="sk-tools-grid">
      <div v-for="n in 3" :key="n" class="sk-tool">
        <div class="sk sk-tool-icon" />
        <div class="sk-tool-lines">
          <div class="sk sk-line" style="width: 42%" />
          <div class="sk sk-line" style="width: 76%; height: 10px" />
        </div>
        <div class="sk sk-tool-chev" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.sk-tools-grid {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.4rem;
}

.sk-tool {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--ke-color-line);
  border-radius: 0.9rem;
  background: var(--ke-color-surface);
}

.sk-tool-icon {
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: 0.7rem;
}

.sk-tool-lines {
  display: grid;
  gap: 0.45rem;
  flex: 1;
}

.sk-tool-chev {
  width: 18px;
  height: 18px;
  flex: none;
  border-radius: 50%;
}
</style>
