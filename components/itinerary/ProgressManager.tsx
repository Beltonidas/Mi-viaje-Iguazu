'use client'

import { useState, useCallback } from 'react'
import GlobalProgress from '@/components/itinerary/GlobalProgress'
import DayCard from '@/components/itinerary/DayCard'
import PreTripChecklist from '@/components/itinerary/PreTripChecklist'
import type { Day, PreTripGroup, UserTaskProgress, UserPreTripProgress } from '@/types'

interface ProgressManagerProps {
  days: Day[]
  preTripGroups: PreTripGroup[]
  userId: string
  initialTaskProgress: UserTaskProgress[]
  initialPreTripProgress: UserPreTripProgress[]
}

export default function ProgressManager({
  days,
  preTripGroups,
  userId,
  initialTaskProgress,
  initialPreTripProgress,
}: ProgressManagerProps) {
  // Track per-day progress contributions: dayId -> { checked, total }
  const [dayProgress, setDayProgress] = useState<Record<string, { checked: number; total: number }>>({})

  const handleDayUpdate = useCallback((dayId: string, checked: number, total: number) => {
    setDayProgress(prev => ({
      ...prev,
      [dayId]: { checked, total },
    }))
  }, [])

  // Sum across all days
  const totalTasks = Object.values(dayProgress).reduce((sum, d) => sum + d.total, 0)
  const totalChecked = Object.values(dayProgress).reduce((sum, d) => sum + d.checked, 0)

  return (
    <>
      <GlobalProgress totalChecked={totalChecked} totalTasks={totalTasks} />

      <div aria-label="Itinerario por día">
        {days.map(day => {
          const dayTaskIds = day.tasks.map(t => t.id)
          const dayProgress = initialTaskProgress.filter(p => dayTaskIds.includes(p.taskId))
          return (
            <DayCard
              key={day.id}
              day={day}
              userId={userId}
              initialProgress={dayProgress}
              onGlobalUpdate={handleDayUpdate}
            />
          )
        })}
      </div>

      <PreTripChecklist
        groups={preTripGroups}
        userId={userId}
        initialProgress={initialPreTripProgress}
      />
    </>
  )
}
