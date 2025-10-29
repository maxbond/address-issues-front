<script lang="ts" setup>
import type { IssueComment } from '@/types/issueComment'
defineProps<{ comments: Array<IssueComment> }>()
</script>
<template>
  <div v-for="comment in comments" v-bind:key="'cmt-' + comment.id" class="chat chat-start mt-2">
    <div class="chat-header">{{ comment.user_name }}</div>
    <div class="chat-bubble chat-bubble-info">{{ comment.comment }}</div>
    <div class="chat-footer opacity-50">10.08.2025 17:45</div>
  </div>
</template>
