<script lang="ts" setup>
import type { Executor } from '@/types/executor'
defineProps<{ executors: Array<Executor> }>()
</script>
<template>
  <div v-for="executor in executors" v-bind:key="executor.id" class="">
    <div class="badge badge-sm badge-primary badge-outline">{{ executor.name }}</div>
  </div>
</template>
