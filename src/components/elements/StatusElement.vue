<script lang="ts" setup>
import type { IssueStatus } from '@/types/issueStatus'
defineProps<{ status?: IssueStatus }>()
function getClass(status?: IssueStatus) {
  switch (status) {
    case 'open':
      return 'badge-error'
    case 'inprogress':
      return 'badge-info'
    case 'done':
      return 'badge-success'
    default:
      return 'badge-warning'
  }
}
</script>
<template>
  <div :class="getClass(status)" class="badge badge-dash">{{ status }}</div>
</template>
