<template>
  <section class="sk-home" aria-hidden="true">
    <div class="sk sk-title" />
    <div class="sk sk-sub" />
    <div class="sk-hero-grid">
      <div class="sk sk-hero" />
      <div class="sk-hero-lines">
        <div class="sk sk-line" />
        <div class="sk sk-line" style="width: 88%" />
        <div class="sk sk-line" style="width: 62%" />
        <div class="sk sk-pill" />
      </div>
    </div>
    <div class="sk-cards">
      <div class="sk sk-card" />
      <div class="sk sk-card" />
      <div class="sk sk-card" />
    </div>
  </section>
</template>

<style scoped>
.sk-home {
  display: grid;
  gap: 1rem;
}

.sk-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 1.25rem;
  align-items: center;
  margin: 0.5rem 0 1.25rem;
}

.sk-hero {
  height: 190px;
  border-radius: 1rem;
}

.sk-hero-lines {
  display: grid;
  gap: 0.65rem;
}

.sk-pill {
  width: 130px;
  height: 38px;
  margin-top: 0.35rem;
  border-radius: 10px;
}

.sk-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
}

.sk-card {
  height: 96px;
}

@media (max-width: 860px) {
  .sk-hero-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .sk-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .sk-cards {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
