<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { createCrudStore } from '@/stores/crud'
import { storeToRefs } from 'pinia'
import type { IssueShort } from '@/types/issueShort'
import type { RequestParams } from '@/types/requestParams'
import IssuesList from '@/components/IssuesList.vue'
import ErrorMessage from '@/components/banners/ErrorMessage.vue'
import SceletonFrame from '@/components/banners/SceletonFrame.vue'
import PagerElement from '@/components/elements/PagerElement.vue'

const useIssueStore = createCrudStore('v1/issues')
const issueStore = useIssueStore()

const { resources, meta, loading } = storeToRefs(issueStore)
const error = ref<string | null>(null)

function loadIssues(params?: RequestParams) {
  issueStore.fetch(params).catch((err) => (error.value = err))
}

onMounted(() => {
  loadIssues()
})
</script>
<template>
  <ErrorMessage v-if="error">{{ error }}</ErrorMessage>
  <SceletonFrame v-if="loading" />
  <IssuesList :issues="resources as IssueShort[]" v-if="resources && !loading" />
  <PagerElement @page-clicked="loadIssues" :meta="meta" v-if="meta" />
</template>
