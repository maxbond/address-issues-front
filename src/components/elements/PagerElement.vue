<script lang="ts" setup>
import type { Meta } from '@/types/meta'
defineProps<{ meta: Meta }>()

const emit = defineEmits(['page-clicked'])
</script>
<template>
  <div class="flex justify-center mt-2">
    <div class="join">
      <button
        class="join-item btn btn-md"
        :class="{ 'btn-active': page == meta.current_page }"
        v-for="page in meta.last_page"
        v-bind:key="'pg-' + page"
        href="#"
        @click.prevent="emit('page-clicked', { page: page })"
      >
        {{ page }}
      </button>
    </div>
  </div>
</template>
