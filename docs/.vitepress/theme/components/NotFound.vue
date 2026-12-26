<template>
  <div class="ml-not-found">
    <div class="ml-not-found-code ml-gradient">404</div>
    <h1 class="ml-not-found-title">Страница не найдена</h1>
    <p class="ml-not-found-desc">
      Страница была перемещена, удалена или адрес введён с опечаткой.
    </p>
    <div class="ml-not-found-actions">
      <a class="VPButton medium brand" :href="withBase('/')">На главную</a>
      <a class="VPButton medium alt" :href="withBase('/wiki/how-to-join')">Как зайти?</a>
      <a class="VPButton medium alt" :href="withBase('/rules/')">Правила</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<style scoped>
.ml-not-found {
  max-width: 640px;
  margin: 0 auto;
  padding: 96px 24px 112px;
  text-align: center;
}

.ml-not-found-code {
  font-size: clamp(5rem, 16vw, 8.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
}

.ml-not-found-title {
  margin: 16px 0 12px;
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ml-not-found-desc {
  margin: 0 auto 32px;
  max-width: 480px;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.ml-not-found-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.ml-not-found-actions .VPButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
  line-height: 38px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.15s ease, opacity 0.15s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.ml-not-found-actions .VPButton.alt {
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.ml-not-found-actions .VPButton.alt:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>
