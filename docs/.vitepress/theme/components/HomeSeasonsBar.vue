<template>
  <div class="ml-hero-seasons">
    <a class="ml-season-btn" :href="withBase('/wiki/season/ml-createaero-2')">
      <iconify-icon icon="solar:rocket-2-bold-duotone" aria-hidden="true" class="ml-season-icon"></iconify-icon>
      <span>ML Create &amp; Aero 2</span>
    </a>
    <a class="ml-season-btn" :href="withBase('/wiki/archive/ml-spark')">
      <iconify-icon icon="solar:archive-bold-duotone" aria-hidden="true" class="ml-season-icon"></iconify-icon>
      <span>ML Spark</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<style scoped>
.ml-hero-seasons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding-top: 12px;
}

@media (min-width: 960px) {
  .ml-hero-seasons {
    justify-content: flex-start;
  }
}

.ml-season-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: 999px;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-size: 13.5px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.ml-season-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ml-season-icon {
  color: var(--vp-c-brand-1);
  font-size: 16px;
}
</style>
