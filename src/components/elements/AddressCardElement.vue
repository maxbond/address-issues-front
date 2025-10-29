<script lang="ts" setup>
import type { Address } from '@/types/address'
defineProps<{ address: Address }>()
</script>
<template>
  <div class="card card-dash shadow-sm bg-base-100">
    <div class="card-body">
      <div class="card-title text-accent">
        {{ address.street.location?.name }}, {{ address.street.name }}, # {{ address.house }},
        <span v-if="address.flat">apt: {{ address.flat }}</span>
      </div>
      <div>
        <span v-if="address.floor">floor: {{ address.floor }}</span>
        <span class="ml-2" v-if="address?.entrance">entrance: {{ address.entrance }}</span>
      </div>
      <div class="flex">
        <div v-if="address.entrance_is_locked === true">
          <div class="badge badge-sm badge-warning">Intercom/Locked</div>
        </div>
        <div v-if="address.has_gate === true">
          <div class="badge badge-sm badge-warning ml-2">Gate</div>
        </div>
      </div>
    </div>
  </div>
</template>
