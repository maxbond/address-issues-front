import type { IssueStatus } from './issueStatus'
import type { IssuePriority } from './issuePriority'
import type { Tag } from './tag'
import type { Phone } from './phone'
import type { Executor } from './executor'
import type { Address } from './address'
import type { IssueComment } from './issueComment'

export type Issue = {
  id?: number
  address_id?: number
  address?: Address
  status: IssueStatus
  priority: IssuePriority
  title: string
  description?: string
  time_period_from?: string
  time_period_to?: string
  tracking_start?: string
  tracking_finish?: string
  tags?: Array<Tag> | Array<number>
  phones?: Array<Phone>
  executors?: Array<Executor> | Array<number>
  comments?: Array<IssueComment>
}
