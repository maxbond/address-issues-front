<script lang="ts" setup>
defineProps<{ errors: object | null }>()

import { ref } from 'vue'

const emit = defineEmits(['login'])

const email = ref<string>('shawna77@example.org')
const password = ref<string>('password')
</script>
<template>
  <form method="POST" class="space-y-6">
    <div>
      <div v-if="errors?.email" class="mt-2 font-medium text-sm/6 text-red-500 dark:text-red-300">
        {{ errors.email[0] }}
      </div>
      <label class="input validator">
        <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g
            stroke-linejoin="round"
            stroke-linecap="round"
            stroke-width="2.5"
            fill="none"
            stroke="currentColor"
          >
            <rect width="20" height="16" x="2" y="4" rx="2"></rect>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
          </g>
        </svg>

        <input id="email" type="email" name="email" v-model="email" />
      </label>
    </div>
    <div>
      <div
        v-if="errors?.password"
        class="mt-2 font-medium text-sm/6 text-red-500 dark:text-red-300"
      >
        {{ errors.password[0] }}
      </div>
      <label class="input validator">
        <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g
            stroke-linejoin="round"
            stroke-linecap="round"
            stroke-width="2.5"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
            ></path>
            <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
          </g>
        </svg>

        <input id="password" v-model="password" type="password" name="password" />
      </label>
    </div>
    <div class="flex items-center w-full">
      <button class="btn btn-primary mt-2" @click.prevent="emit('login', email, password)">
        Login
      </button>
    </div>
  </form>
</template>
