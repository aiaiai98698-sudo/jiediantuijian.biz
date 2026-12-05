<template>
  <img
    class="na-atlas-logo"
    src="/avatar.webp"
    alt="NODE ATLAS｜节点推荐"
    :width="size"
    :height="size"
    :style="{ width: size + 'px', height: size + 'px' }"
  />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), {
  size: 28,
})
</script>

<style scoped>
.na-atlas-logo {
  display: inline-block;
  flex-shrink: 0;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--na-border-strong);
  background: #E8EFF3;
}
</style>
