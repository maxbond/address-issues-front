<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user'
import ErrorMessage from '@/components/banners/ErrorMessage.vue'
import LoginForm from '@/components/forms/LoginForm.vue'

const userStore = useUserStore()
const router = useRouter()

const error = ref<string | null>(null)
const { errors } = storeToRefs(userStore)

function login(email: string, password: string) {
  userStore
    .auth(email, password)
    .then(() => userStore.getUserInfo())
    .then(() => router.push({ name: 'home' }))
    .catch((err) => (error.value = err))
}
</script>
<template>
  <div class="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
    <ErrorMessage v-if="error">{{ error }}</ErrorMessage>
    <div class="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
      <h2 class="mb-2">Enter your credentials</h2>
      <LoginForm @login="login" :errors="errors" />
    </div>
  </div>
</template>
