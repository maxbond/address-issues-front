import { defineStore } from 'pinia'
import { useApi } from '@/api'
import { ref } from 'vue'
import type { Links } from '@/types/links'
import type { Meta } from '@/types/meta'
import { getErrorMessage, getErrorsBag, trailingSlash } from '@/helpers'

interface ApiResource {
  data: object
}

interface ApiResources {
  data: Array<object>
  links: Links
  meta: Meta
}

export const createCrudStore = (resourceEndPoint: string) => {
  return defineStore(resourceEndPoint, () => {
    const resources = ref<object[]>([])
    const resource = ref<object | null>(null)
    const links = ref<Links | null>(null)
    const meta = ref<Meta | null>(null)
    const errors = ref<object | null>(null)
    const loading = ref<boolean>(false)

    const api = useApi()

    async function fetch(params?: object): Promise<Array<object>> {
      try {
        loading.value = true
        const response = await api.get<ApiResources>(resourceEndPoint, { params })
        resources.value = response.data.data
        links.value = response.data.links
        meta.value = response.data.meta
        return resources.value
      } catch (err: unknown) {
        throw new Error(getErrorMessage(err, 'Failed to fetch resource'))
      } finally {
        loading.value = false
      }
    }

    async function get(id: number): Promise<object> {
      try {
        loading.value = true
        const response = await api.get<ApiResource>(trailingSlash(resourceEndPoint) + id)
        resource.value = response.data.data
        return resource.value
      } catch (err: unknown) {
        throw new Error(getErrorMessage(err, 'Failed to get resource item'))
      } finally {
        loading.value = false
      }
    }

    async function create(item: object): Promise<object> {
      try {
        loading.value = true
        const response = await api.post<ApiResource>(resourceEndPoint, item)
        resource.value = response.data.data
        return resource.value
      } catch (err: unknown) {
        errors.value = getErrorsBag(err)
        throw new Error(getErrorMessage(err, 'Failed to create resource'))
      } finally {
        loading.value = false
      }
    }

    async function update(id: number, item: object): Promise<void> {
      try {
        loading.value = true
        const response = await api.put<ApiResource>(trailingSlash(resourceEndPoint) + id, item)
        resource.value = response.data.data
      } catch (err: unknown) {
        errors.value = getErrorsBag(err)
        throw new Error(getErrorMessage(err, 'Failed to update resource'))
      } finally {
        loading.value = false
      }
    }

    async function destroy(id: number): Promise<void> {
      try {
        loading.value = true
        await api.delete(trailingSlash(resourceEndPoint) + id)
      } catch (err: unknown) {
        errors.value = getErrorsBag(err)
        throw new Error(getErrorMessage(err, 'Failed to delete resource'))
      } finally {
        loading.value = false
      }
    }

    return {
      resource,
      resources,
      fetch,
      get,
      errors,
      create,
      update,
      destroy,
      links,
      meta,
      loading,
    }
  })
}
