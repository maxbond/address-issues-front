<script lang="ts" setup>
defineProps<{ setAddress?: Address }>()

import { ref } from 'vue'
import type { Address } from '@/types/address'
import LocationSelectElement from '../elements/LocationSelectElement.vue'
import StreetSelectElement from '../elements/StreetSelectElement.vue'

const address = ref<Address>({})
const locationId = ref<number>()
const streetId = ref<number>()

const emit = defineEmits(['form-submitted'])

const locationSelected = (selectedLocationId: number) => (locationId.value = selectedLocationId)
const streetSelected = (selectedStreetId: number) => (streetId.value = selectedStreetId)

function submitAddress() {
  address.value.street_id = streetId.value
  emit('form-submitted', address.value)
}
</script>
<template>
  <form method="POST">
    <div class="flex flex-wrap justify-start">
      <div class="basis-1/2 sm:w-full">
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">Location</legend>
          <LocationSelectElement @location-selected="locationSelected" />
        </fieldset>
        <fieldset
          class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4"
          v-if="locationId"
        >
          <legend class="fieldset-legend">Street</legend>
          <StreetSelectElement @street-selected="streetSelected" :location_id="locationId" />
        </fieldset>
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">House</legend>
          <input type="text" name="house" class="input" v-model="address.house" required />
        </fieldset>
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">Flat</legend>
          <input type="text" name="flat" class="input" v-model="address.flat" />
        </fieldset>
      </div>
      <div class="basis-1/3 sm:w-full">
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-sm border p-4">
          <legend class="fieldset-legend">Entrance</legend>
          <input type="text" name="entrance" class="input" v-model="address.entrance" />
        </fieldset>

        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-sm border p-4">
          <legend class="fieldset-legend">Floor</legend>
          <input type="text" name="floor" class="input" v-model="address.floor" />
        </fieldset>

        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-sm border p-4">
          <legend class="fieldset-legend">Locked entrance?</legend>
          <input
            type="checkbox"
            name="entrance_is_locked"
            class="toggle"
            v-model="address.entrance_is_locked"
          />
        </fieldset>
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-sm border p-4">
          <legend class="fieldset-legend">Has gate?</legend>
          <input type="checkbox" name="has_gate" class="toggle" v-model="address.has_gate" />
        </fieldset>
      </div>
    </div>
    <div>
      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
        <legend class="fieldset-legend">Comment</legend>
        <textarea class="textarea h-24 w-full" v-model="address.comment"></textarea>
      </fieldset>
    </div>
    <button
      class="btn btn-primary mt-2"
      @click.prevent="submitAddress"
      :class="{ 'btn-disabled': !streetId || !address?.house }"
    >
      <slot></slot>
    </button>
  </form>
</template>
