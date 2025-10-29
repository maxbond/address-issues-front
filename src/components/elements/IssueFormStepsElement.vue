<script lang="ts" setup>
defineProps<{ step: number }>()
const emit = defineEmits(['step-back'])
</script>
<template>
  <button v-if="step > 1" @click.prevent="emit('step-back')" class="btn btn-primary">Back</button>
  <ul class="steps mb-2">
    <li class="step step-primary">Choose address</li>
    <li class="step" :class="{ 'step-primary': step >= 2 }">Create issue</li>
    <li class="step" :class="{ 'step-primary': step >= 3 }">Assign executors</li>
  </ul>
</template>
