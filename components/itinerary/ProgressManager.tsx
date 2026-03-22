'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import GlobalProgress from '@/components/itinerary/GlobalProgress'
import DayCard from '@/components/itinerary/DayCard'
import PreTripChecklist from '@/components/itinerary/PreTripChecklist'
import CompletionModal from '@/components/itinerary/CompletionModal'
import type { Day, PreTripGroup, UserTaskProgress, UserPreTripProgress } from '@/types'

interface ProgressManagerProps {
  days: Day[]
  preTripGroups: PreTripGroup[]
  userId: string
  initialTaskProgress: UserTaskProgress[]
  initialPreTripProgress: UserPreTripProgress[]
}

function launchConfetti() {
  const colors = ['#52B788', '#C9A84C', '#4E9BBF', '#74C69D', '#A0714F', '#F4EED8']
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const dot = document.createElement('div')
      dot.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: -10px;
        width: ${6 + Math.random() * 6}px;
        height: ${6 + Math.random() * 6}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events: none;
        z-index: 9999;
        animation: confetti-fall ${1.5 + Math.random() * 2}s linear forwards;
      `
      document.body.appendChild(dot)
      setTimeout(() => dot.remove(), 3500)
    }, i * 60)
  }
}

export default function ProgressManager({
  days,
  preTripGroups,
  userId,
  initialTaskProgress,
  initialPreTripProgress,
}: ProgressManagerProps) {
  const [dayProgress, setDayProgress] = useState<Record<string, { checked: number; total: number }>>({})
  const [showModal, setShowModal] = useState(false)
  const hasShownModal = useRef(false)

  const handleDayUpdate = useCallback((dayId: string, checked: number, total: number) => {
    setDayProgress(prev => ({
      ...prev,
      [dayId]: { checked, total },
    }))
  }, [])

  const totalTasks = Object.values(dayProgress).reduce((sum, d) => sum + d.total, 0)
  const totalChecked = Object.values(dayProgress).reduce((sum, d) => sum + d.checked, 0)

  useEffect(() => {
    if (totalTasks > 0 && totalChecked === totalTasks && !hasShownModal.current) {
      hasShownModal.current = true
      setTimeout(() => {
        launchConfetti()
        setShowModal(true)
      }, 1000)
    }
  }, [totalChecked, totalTasks])

  return (
    <>
      <GlobalProgress totalChecked={totalChecked} totalTasks={totalTasks} />

      <div style={{ padding: '22px 20px 4px' }}>
        <div style={{ fontSize: '.68rem', fontWeight: 600, color: 'var(--moss)', letterSpacing: '.14em', textTransform: 'uppercase' as const, marginBottom: '4px' }}>Tu aventura</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--deep-forest)', lineHeight: 1.2 }}>Itinerario día a día</div>
      </div>

      <div aria-label="Itinerario por día" style={{ padding: '12px 0 32px' }}>
        {days.map(day => {
          const dayTaskIds = day.tasks.map(t => t.id)
          const dayInitialProgress = initialTaskProgress.filter(p => dayTaskIds.includes(p.taskId))
          return (
            <DayCard
              key={day.id}
              day={day}
              userId={userId}
              initialProgress={dayInitialProgress}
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

      <CompletionModal show={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}
