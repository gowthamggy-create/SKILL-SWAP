/**
 * Schedule data used for meeting requests, upcoming sessions, and history.
 */
export type ScheduleStatus = 'pending' | 'scheduled' | 'completed' | 'rejected' | 'cancelled'
export type MeetingType = 'Mutual Learning' | 'One Person Teaching'

export type ScheduleItem = {
  id: string
  senderId: string
  receiverId: string
  topic: string
  time: string // ISO datetime string
  type: MeetingType
  status: ScheduleStatus
}

// Starting with an empty list. Persisted schedules are stored in localStorage.
export const schedules: ScheduleItem[] = []
