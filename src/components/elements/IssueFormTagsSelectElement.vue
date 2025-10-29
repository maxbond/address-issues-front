<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import type { Tag } from '@/types/tag'
import { createCrudStore } from '@/stores/crud'

const allTags = ref<Array<Tag>>()
const tag = ref<Tag>()

const useTagsStore = createCrudStore('v1/tags')
const tagsStore = useTagsStore()

const emit = defineEmits(['add-tag'])

onMounted(() => tagsStore.fetch().then((res) => (allTags.value = res)))
</script>
<template>
  <div class="join">
    <select name="tags" id="tags" v-if="allTags" v-model="tag" class="select join-item">
      <option v-for="tag in allTags as Tag[]" :key="tag.id" :value="tag">{{ tag.tag }}</option>
    </select>
    <button class="btn join-item" @click.prevent="emit('add-tag', tag)">+</button>
  </div>
</template>
