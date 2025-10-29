<script lang="ts" setup>
import type { IssuePriority } from '@/types/issuePriority'
defineProps<{ priority?: IssuePriority }>()
function getClass(priority?: IssuePriority) {
  switch (priority) {
    case 'low':
      return 'badge-accent'
    case 'high':
      return 'badge-warning'
    case 'immediately':
      return 'badge-error'
    default:
      return 'badge-success'
  }
}
</script>
<template>
  <div :class="getClass(priority)" class="badge text-white ml-2">{{ priority }}</div>
</template>
