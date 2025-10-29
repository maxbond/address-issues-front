import { defineStore } from 'pinia'
import { useApi } from '@/api'
import { ref, computed } from 'vue'
import type { User } from '@/types/user'
import { getErrorMessage, getErrorsBag } from '@/helpers'

interface UserResponse {
  data: User
}

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30

function getTokenFromCookie(): string | null {
  const match = document.cookie.split('; ').find((row) => row.startsWith('token='))
  return match ? match.split('=')[1] : null
}

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)
  const tokenRef = ref<string | null>(null)
  const errors = ref<object | null>(null)

  const token = computed(() => tokenRef.value ?? getTokenFromCookie() ?? '')

  async function auth(email: string, password: string): Promise<string> {
    const api = useApi(false)
    try {
      const response = await api.post<{ token: string }>('login/', { email, password })
      tokenRef.value = response.data.token
      document.cookie = `token=${tokenRef.value};SameSite=Strict;max-age=${COOKIE_MAX_AGE_SECONDS};path=/`
      return tokenRef.value
    } catch (err: unknown) {
      errors.value = getErrorsBag(err)
      throw new Error(getErrorMessage(err, 'Authentication failed'))
    }
  }

  async function logout(): Promise<void> {
    user.value = null
    tokenRef.value = null
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
  }

  async function getUserInfo(): Promise<User | null> {
    const api = useApi()
    try {
      const response = await api.get<UserResponse>('v1/user')
      user.value = response.data.data
      return user.value
    } catch (err: unknown) {
      throw new Error(getErrorMessage(err, 'Failed to get user information'))
    }
  }

  return { user, token, errors, auth, logout, getUserInfo }
})
