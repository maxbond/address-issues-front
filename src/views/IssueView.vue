<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import type { Issue } from '@/types/issue'
import { createCrudStore } from '@/stores/crud'
import IssueItem from '@/components/IssueItem.vue'
import ErrorMessage from '@/components/banners/ErrorMessage.vue'
import SceletonFrame from '@/components/banners/SceletonFrame.vue'

const route = useRoute()

const useIssueStore = createCrudStore('v1/issues')
const issueStore = useIssueStore()

const { resource, loading } = storeToRefs(issueStore)
const error = ref<string | null>(null)

function loadIssue(id: number) {
  issueStore.get(id).catch((err) => (error.value = err))
}

onMounted(() => {
  loadIssue(parseInt(route.params.id))
})
</script>
<template>
  <SceletonFrame v-if="loading" />
  <ErrorMessage v-if="error">{{ error }}</ErrorMessage>
  <IssueItem :issue="resource as Issue" v-if="resource && !loading" />
</template>
