<script lang="ts" setup>
import type { Tag } from '@/types/tag'
defineProps<{ tags: Array<Tag> }>()
</script>
<template>
  <span v-for="tag in tags" v-bind:key="tag.id" class="badge badge-ghost ml-2">{{ tag.tag }}</span>
</template>
