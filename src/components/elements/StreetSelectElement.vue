<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { createCrudStore } from '@/stores/crud'
import type { Street } from '@/types/street'

const props = defineProps<{ location_id: number }>()

const useStreetsStore = createCrudStore('v1/streets')
const streetsStore = useStreetsStore()
const { resources } = storeToRefs(streetsStore)
const streetId = ref<number>()

const emit = defineEmits(['street-selected'])

const streetSelected = () => emit('street-selected', streetId.value)

onMounted(() => streetsStore.fetch({ location_id: props.location_id }))
</script>
<template>
  <div class="join">
    <select
      name="street"
      id="street"
      class="select join-item"
      v-model="streetId"
      @change="streetSelected"
    >
      <option :value="street.id" v-for="street in resources as Street[]" v-bind:key="street.id">
        {{ street.name }}
      </option>
    </select>
    <button class="btn join-item">Add</button>
  </div>
</template>
