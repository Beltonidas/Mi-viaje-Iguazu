export type TabType = 'tips' | 'transport' | 'docs'

export interface InfoItem {
  text: string
}

export interface InfoTab {
  type: TabType
  label: string
  items: InfoItem[]
}

export interface Task {
  id: string
  text: string
  orderIndex: number
}

export interface Day {
  id: string
  dayNumber: number
  dateLabel: string
  title: string
  tasks: Task[]
  infoTabs: InfoTab[]
}

export interface PreTripGroup {
  id: string
  title: string
  emoji: string
  orderIndex: number
  tasks: PreTripTask[]
}

export interface PreTripTask {
  id: string
  text: string
  orderIndex: number
}

export interface UserTaskProgress {
  taskId: string
  isCompleted: boolean
}

export interface UserPreTripProgress {
  preTaskId: string
  isCompleted: boolean
}
