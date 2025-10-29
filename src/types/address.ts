import type { Street } from './street'
export type Address = {
  id?: number
  street_id?: number
  house: string
  flat?: string
  floor?: number
  entrance?: number
  entrance_is_locked?: boolean
  has_gate?: boolean
  comment?: string
  street: Street
}
