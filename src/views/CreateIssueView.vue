<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Address } from '@/types/address'
import type { Issue } from '@/types/issue'
import type { Executor } from '@/types/executor'
import { IssueStatus } from '@/types/issueStatus'
import AddressForm from '@/components/forms/AddressForm.vue'
import IssueForm from '@/components/forms/IssueForm.vue'
import ExecutorsForm from '@/components/forms/ExecutorsForm.vue'
import ErrorMessage from '@/components/banners/ErrorMessage.vue'
import IssueFormStepsElement from '@/components/elements/IssueFormStepsElement.vue'
import { createCrudStore } from '@/stores/crud'
import { getErrorMessage } from '@/helpers'

const ADDRESS_STEP = 1
const ISSUE_STEP = 2
const EXECUTORS_STEP = 3

const step = ref<number>(ADDRESS_STEP)
const address = ref<Address>()
const issue = ref<Issue>()
const error = ref<string>('')

const useIssueStore = createCrudStore('v1/issues')
const useAddressStore = createCrudStore('v1/addresses')
const issueStore = useIssueStore()
const addressStore = useAddressStore()
const router = useRouter()

async function addressSubmit(formAddress: Address) {
  const checkExistAddressParams: Partial<Address> = {
    street_id: formAddress.street_id,
    house: formAddress.house,
  }
  if (formAddress.flat) {
    checkExistAddressParams.flat = formAddress.flat
  }

  let addressId: number | undefined

  try {
    const existAddress = (await addressStore.fetch(checkExistAddressParams)) as Address[]

    if (existAddress.length) {
      addressId = existAddress[0]?.id
    } else {
      const newAddress = (await addressStore.create(formAddress)) as Address
      addressId = newAddress.id
    }

    address.value = {
      ...formAddress,
      id: addressId,
    } as Address
    step.value = ISSUE_STEP
  } catch (e: unknown) {
    error.value = getErrorMessage(e, "Can't save the address")
  }
}

function executorsSubmit(executors: Array<Executor>) {
  issue.value.executors = executors.map((e) => e.id)
  issueStore
    .create(issue.value)
    .then((newIssue) => router.push('/issues/' + newIssue.id))
    .catch((e) => (error.value = e))
}

function issueSubmit(formIssue: Issue) {
  const dateFrom = new Date(formIssue.time_period_from as string).toJSON()
  const dateTo = new Date(formIssue.time_period_to as string).toJSON()
  issue.value = {
    ...formIssue,
    time_period_from: dateFrom,
    time_period_to: dateTo,
    address_id: address.value!.id,
    status: IssueStatus.Open,
    tags: formIssue.tags?.map((e) => e.id) ?? [],
  } as Issue
  step.value = EXECUTORS_STEP
}
</script>
<template>
  <IssueFormStepsElement :step="step" @step-back="step--" />
  <ErrorMessage v-if="error">{{ error }}</ErrorMessage>
  <AddressForm v-if="step === ADDRESS_STEP" @form-submitted="addressSubmit">Next</AddressForm>
  <IssueForm v-if="step === ISSUE_STEP" @form-submitted="issueSubmit">Next</IssueForm>
  <ExecutorsForm v-if="step === EXECUTORS_STEP" @form-submitted="executorsSubmit"
    >Create</ExecutorsForm
  >
</template>
