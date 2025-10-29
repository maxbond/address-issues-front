import type { IssueStatus } from './issueStatus'
import type { IssuePriority } from './issuePriority'
import type { Tag } from './tag'
import type { Executor } from './executor'
import type { AddressShort } from './addressShort'

export type IssueShort = {
  id: number
  address?: AddressShort
  status: IssueStatus
  priority: IssuePriority
  title: string
  time_period_from: string
  time_period_to: string
  tags?: Array<Tag>
  executors?: Array<Executor>
}
