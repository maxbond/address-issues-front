<script lang="ts" setup>
const props = defineProps<{ setExecutors?: Array<Executor> }>()

import { onMounted, ref, reactive } from 'vue'
import { createCrudStore } from '@/stores/crud'
import type { Executor } from '@/types/executor'

const useExecutorsStore = createCrudStore('v1/executors')
const executorsStore = useExecutorsStore()

const allActiveExecutors = ref<Array<Executor>>()
const executors = reactive<Array<Executor>>([])

const emit = defineEmits(['form-submitted'])

const executorIsSelected = (executor: Executor) =>
  executors.findIndex((e) => e.id === executor.id) !== -1

function checkboxChanged(event: Event, executor: Executor) {
  if (event.target.checked) {
    if (!executorIsSelected(executor)) {
      executors.push(executor)
    }
  } else {
    const idx = executors.findIndex((e) => e.id === executor.id)
    executors.splice(idx, 1)
  }
}

onMounted(() => {
  executorsStore.fetch().then((res) => {
    allActiveExecutors.value = res
    if (props.setExecutors) {
      props.setExecutors.forEach((executor) => executors.push(executor))
    }
  })
})
</script>
<template>
  <ul v-if="allActiveExecutors" class="list">
    <li v-for="executor in allActiveExecutors" class="list-row" :key="executor.id">
      <label class="label text-2xl text-black">
        <input
          type="checkbox"
          :checked="executorIsSelected(executor)"
          class="checkbox checkbox-accent"
          @change="checkboxChanged($event, executor)"
        />
        {{ executor.name }}
      </label>
    </li>
  </ul>
  <button @click.prevent="emit('form-submitted', executors)" class="btn btn-primary">
    <slot></slot>
  </button>
</template>
