<script lang="ts" setup>
import type { Phone } from '@/types/phone'
defineProps<{ phones: Array<Phone> }>()
</script>
<template>
  <div class="card card-dash shadow-sm bg-green-100">
    <div class="card-body">
      <div class="text-md" v-for="phone in phones" v-bind:key="'ph-' + phone.id">
        {{ phone.phone }} <span class="text-gray-600 text-sm">{{ phone.comment }}</span>
      </div>
    </div>
  </div>
</template>
