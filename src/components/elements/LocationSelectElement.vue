<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { createCrudStore } from '@/stores/crud'
import type { Location } from '@/types/location'

const useLocationsStore = createCrudStore('v1/locations')
const locationsStore = useLocationsStore()
const { resources } = storeToRefs(locationsStore)
const locationId = ref<number>()

const emit = defineEmits(['location-selected'])

const locationSelected = () => emit('location-selected', locationId.value)

onMounted(() =>
  locationsStore.fetch().then(() => {
    if (resources.value.length == 1) {
      locationId.value = resources.value[0].id
      emit('location-selected', locationId.value)
    }
  }),
)
</script>
<template>
  <select
    name="location"
    id="location"
    class="select"
    v-model="locationId"
    @change="locationSelected"
  >
    <option
      :value="location.id"
      v-for="location in resources as Location[]"
      v-bind:key="location.id"
    >
      {{ location.name }}
    </option>
  </select>
</template>
