<template>
  <span class="na-status-pill" :class="statusClass">
    <span class="na-status-dot" aria-hidden="true" />
    <span>{{ label || status }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status: string
  label?: string
}>()

const statusClass = computed(() => {
  const s = props.status.toLowerCase()
  if (s.includes('measured supported') || s === 'verified' || s === 'active') return 'na-status-verified'
  if (s.includes('measured data')) return 'na-status-measured'
  if (s.includes('vendor')) return 'na-status-vendor'
  if (s.includes('user')) return 'na-status-user'
  if (s.includes('partial')) return 'na-status-partial'
  if (s.includes('conflict')) return 'na-status-conflicted'
  if (s.includes('historical')) return 'na-status-historical'
  if (s.includes('unavailable')) return 'na-status-unavail'
  if (s.includes('not tested')) return 'na-status-nottested'
  return 'na-status-unknown'
})
</script>
