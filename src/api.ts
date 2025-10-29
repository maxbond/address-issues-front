import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'

export const useApi = (withAuth: boolean = true): AxiosInstance => {
  const userStore = useUserStore()
  const token = userStore.token
  /**
   * @todo Move to environment variable
   */
  const baseUrl = 'http://localhost:36000/api/'
  const router = useRouter()

  if (withAuth && !token) {
    router.push({ name: 'login' })
  }

  const headers: Record<string, string> = {
    'X-Requested-With': 'XMLHttpRequest',
  }

  if (withAuth) {
    headers['Authorization'] = 'Bearer ' + token
  }

  return axios.create({
    baseURL: baseUrl,
    headers,
  })
}
