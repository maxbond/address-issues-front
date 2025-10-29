<script lang="ts" setup>
import type { IssueShort } from '@/types/issueShort'
import { RouterLink } from 'vue-router'
import StatusElement from './elements/StatusElement.vue'
import PriorityElement from './elements/PriorityElement.vue'

defineProps<{ issues: Array<IssueShort> }>()
const localDate = (date: string) => new Date(date).toLocaleDateString()
</script>
<template>
  <ul class="list bg-base-100 rounded-box shadow-md">
    <li class="list-row" v-for="issue in issues" :key="issue.id">
      <div class="w-30">
        <StatusElement class="ml-2" :status="issue.status" />
      </div>
      <div class="list-col-grow">
        <div class="font-bold">{{ issue?.address?.address }}</div>
        <div class="text-lg uppercase font-semibold text-accent">
          <RouterLink :to="'/issues/' + issue.id">#{{ issue.id }} {{ issue.title }}</RouterLink>
        </div>
        <div class="font-bold text-gray-400">Due to {{ localDate(issue.time_period_to) }}</div>
      </div>
      <PriorityElement :priority="issue.priority" />
    </li>
  </ul>
</template>
