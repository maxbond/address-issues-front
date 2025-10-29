<script lang="ts" setup>
const props = defineProps<{ setIssue?: Issue }>()

import type { Issue } from '@/types/issue'
import type { Phone } from '@/types/phone'
import type { Tag } from '@/types/tag'
import { IssuePriority } from '@/types/issuePriority'
import IssueFormTagsSelectElement from '../elements/IssueFormTagsSelectElement.vue'
import { ref, reactive, onMounted } from 'vue'

const emit = defineEmits(['form-submitted'])

const issue = ref<Issue>({})
const phones = reactive<Array<Phone>>([])
const tags = reactive<Array<Tag>>([])
const newPhone = ref<Phone>({})
const priorityValues = Object.values(IssuePriority)

const removePhone = (idx: number) => phones.splice(idx, 1)
const removeTag = (idx: number) => tags.splice(idx, 1)

function submitIssue() {
  issue.value.phones = phones
  issue.value.tags = tags
  emit('form-submitted', issue.value)
}

function addPhone() {
  phones.push({ phone: newPhone.value.phone, comment: newPhone.value.comment })
  newPhone.value.comment = newPhone.value.phone = ''
}

function addTag(tag: Tag) {
  if (!tags.filter((e) => e.id === tag.id).length) {
    tags.push(tag)
  }
}

onMounted(() => {
  if (props.setIssue) {
    issue.value = props.setIssue
    tags = issue.value.tags
    issue.value.phones?.forEach((p) =>
      phones.push({ id: p.id, phone: p.phone, comment: p.comment }),
    )
  }
})
</script>
<template>
  <form method="POST">
    <div class="w-full">
      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
        <legend class="fieldset-legend">Issue reason</legend>
        <input type="text" name="title" class="input w-full" v-model="issue.title" required />
      </fieldset>
    </div>
    <div class="flex flex-wrap justify-start">
      <div class="basis-1/2 sm:w-full">
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">Priority</legend>
          <select name="priority" id="priority" class="select" v-model="issue.priority" required>
            <option v-for="priority in priorityValues" :value="priority" :key="priority">
              {{ priority }}
            </option>
          </select>
        </fieldset>
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">Phones</legend>
          <div class="join">
            <input
              type="text"
              name="newPhone"
              placeholder="phone"
              class="input join-item"
              v-model="newPhone.phone"
            />
            <input
              type="text"
              placeholder="phone comment"
              name="newPhoneComment"
              class="input join-item"
              v-model="newPhone.comment"
            />
            <button class="btn" @click.prevent="addPhone">+</button>
          </div>
          <div v-if="phones">
            <div
              v-for="(phone, idx) in phones"
              :key="phone.phone"
              class="font-bold text-2xl text-gray-400"
            >
              {{ phone.phone }} {{ phone.comment }} [<a
                href="#"
                @click.prevent="removePhone(idx)"
                class="text-red-600"
                >-</a
              >]
            </div>
          </div>
        </fieldset>
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">Tags</legend>
          <IssueFormTagsSelectElement @add-tag="addTag" />
          <div v-for="(tag, idx) in tags" class="badge badge-accent" v-bind:key="'tg-' + tag.id">
            {{ tag.tag }} [<a href="#" @click.prevent="removeTag(idx)" class="text-red-800">-</a>]
          </div>
        </fieldset>
      </div>
      <div class="basis-1/2 sm:w-full">
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">From date</legend>
          <input
            type="datetime-local"
            name="time_period_from"
            class="input"
            required
            v-model="issue.time_period_from"
          />
        </fieldset>
        <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4">
          <legend class="fieldset-legend">Deadline</legend>
          <input
            type="datetime-local"
            name="time_period_from"
            class="input join-item"
            required
            v-model="issue.time_period_to"
          />
        </fieldset>
      </div>
    </div>
    <div>
      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
        <legend class="fieldset-legend">Description</legend>
        <textarea class="textarea h-24 w-full" v-model="issue.description"></textarea>
      </fieldset>
    </div>
    <button
      :class="{
        'btn-disabled':
          !issue.title || !issue.priority || !issue.time_period_from || !issue.time_period_to,
      }"
      class="btn btn-primary mt-2"
      @click.prevent="submitIssue"
    >
      <slot></slot>
    </button>
  </form>
</template>
