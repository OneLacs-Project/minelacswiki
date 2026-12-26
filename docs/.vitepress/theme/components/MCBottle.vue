<template>
  <div
    :class="['minecraft-bottle-container', size]"
    role="img"
    :aria-label="label || 'Бутылка напитка'"
  >
    <div
      class="minecraft-bottle"
      :style="{ backgroundImage: `url('${resolvedTexture}')` }"
    ></div>
    <div
      class="liquid"
      :style="{ backgroundColor: color, clipPath: liquidClipPath }"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = withDefaults(
  defineProps<{
    color: string
    size?: 'big' | 'medium' | 'small'
    texture?: string
    liquidFill?: number
    label?: string
  }>(),
  {
    size: 'medium',
    texture: '/minecraft/items/minecraft_bottle_texture.png',
    liquidFill: 50,
    label: '',
  }
)

const resolvedTexture = computed(() =>
  props.texture.startsWith('/') ? withBase(props.texture) : props.texture
)

const clampedFill = computed(() => Math.min(100, Math.max(0, props.liquidFill)))

const liquidClipPath = computed(
  () => `inset(${100 - clampedFill.value}% 25% 12.5% 31.4%)`
)
</script>

<style scoped>
.minecraft-bottle-container {
  position: relative;
  display: inline-block;
  overflow: hidden;
}

.minecraft-bottle-container.small {
  width: 64px;
  height: 64px;
}

.minecraft-bottle-container.medium {
  width: 128px;
  height: 128px;
}

.minecraft-bottle-container.big {
  width: 160px;
  height: 160px;
}

.minecraft-bottle {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  image-rendering: pixelated;
  z-index: 2;
}

.minecraft-bottle-container .liquid {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  transition: clip-path 0.3s ease;
}
</style>
