<script lang="ts" setup>
import type { Issue } from '@/types/issue'
import StatusElement from './elements/StatusElement.vue'
import PriorityElement from './elements/PriorityElement.vue'
import IssueCommentsElement from './elements/IssueCommentsElement.vue'
import IssueExecutorsElement from './elements/IssueExecutorsElement.vue'
import IssueTagsElement from './elements/IssueTagsElement.vue'
import AddressCardElement from './elements/AddressCardElement.vue'
import IssuePhonesElement from './elements/IssuePhonesElement.vue'
defineProps<{ issue: Issue }>()
</script>
<template>
  <div class="card bg-base-100 w-full shadow-sm">
    <div class="card-body">
      <h2 class="card-title">{{ issue.title }} #{{ issue.id }}</h2>
      <div>
        <PriorityElement :priority="issue.priority" />
        <StatusElement class="ml-2" :status="issue.status" />
        <IssueTagsElement v-if="issue.tags" :tags="issue.tags" />
      </div>
      <AddressCardElement :address="issue.address" v-if="issue.address" />
      <IssuePhonesElement :phones="issue.phones" v-if="issue.phones?.length" />
      <div class="card card-dash shadow-sm bg-base-200" v-if="issue.description">
        <div class="card-body">
          <p class="text-lg text-gray-600">{{ issue.description }}</p>
        </div>
      </div>
      <div class="mt-2">
        <IssueExecutorsElement :executors="issue.executors" v-if="issue.executors" />
      </div>
      <div class="card-actions justify-end">
        <div class="join">
          <button class="join-item btn btn-sm btn-success" v-if="issue.status === 'open'">
            Begin task
          </button>
          <button class="join-item btn btn-sm btn-success" v-if="issue.status === 'inprogress'">
            Done
          </button>
          <button class="join-item btn btn-sm btn-primary">Edit</button>
          <button
            class="btn btn-sm btn-warning"
            v-if="issue.status !== 'canceled' && issue.status !== 'done'"
          >
            Cancel issue
          </button>
        </div>
      </div>
      <IssueCommentsElement :comments="issue.comments" v-if="issue.comments" />
    </div>
  </div>
</template>
