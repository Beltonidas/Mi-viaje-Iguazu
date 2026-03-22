'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Day, UserTaskProgress } from '@/types'
import ChecklistItem from './ChecklistItem'
import InfoTabs from './InfoTabs'
import styles from './DayCard.module.css'

interface DayCardProps {
  day: Day
  userId: string
  initialProgress: UserTaskProgress[]
  onGlobalUpdate: (dayId: string, checked: number, total: number) => void
}

export default function DayCard({ day, userId, initialProgress, onGlobalUpdate }: DayCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [checkedTasks, setCheckedTasks] = useState<Set<string>>(() => {
    const s = new Set<string>()
    initialProgress.forEach(p => {
      if (p.isCompleted) s.add(p.taskId)
    })
    return s
  })

  const total = day.tasks.length
  const checked = checkedTasks.size
  const isDone = total > 0 && checked === total

  // Notify parent of this day's contribution on mount and on changes
  useEffect(() => {
    onGlobalUpdate(day.id, checked, total)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked, total])

  // Auto-close when done
  useEffect(() => {
    if (isDone && isOpen) {
      const timer = setTimeout(() => setIsOpen(false), 800)
      return () => clearTimeout(timer)
    }
  }, [isDone, isOpen])

  const handleCheck = useCallback(async (taskId: string, isCompleted: boolean) => {
    // Optimistic update
    setCheckedTasks(prev => {
      const next = new Set(prev)
      isCompleted ? next.add(taskId) : next.delete(taskId)
      return next
    })

    // Persist to Supabase
    const supabase = createClient()
    await supabase
      .from('user_task_progress')
      .upsert(
        {
          user_id: userId,
          task_id: taskId,
          is_completed: isCompleted,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,task_id' }
      )
  }, [userId])

  const toggleCard = () => {
    setIsOpen(prev => !prev)
  }

  const pct = total > 0 ? Math.round((checked / total) * 100) : 0

  return (
    <article className={`${styles.card}${isDone ? ` ${styles.done}` : ''}${isOpen ? ` ${styles.open}` : ''}`}>
      <button
        className={styles.header}
        onClick={toggleCard}
        aria-expanded={isOpen}
        aria-controls={`day-body-${day.id}`}
      >
        <div className={styles.dayMeta}>
          <span className={styles.dayNumber}>Día {day.dayNumber}</span>
          <span className={styles.dayDate}>{day.dateLabel}</span>
          <span className={styles.dayTitle}>{day.title}</span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.badge}>
            {isDone ? '✓ Completado' : `${checked}/${total}`}
          </span>
          <span className={styles.chevron} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </span>
        </div>
      </button>

      <div
        id={`day-body-${day.id}`}
        className={styles.body}
        aria-hidden={!isOpen}
      >
        <div className={styles.bodyInner}>
          <div className={styles.miniProgress}>
            <div className={styles.miniTrack}>
              <div className={styles.miniBar} style={{ width: `${pct}%` }} />
            </div>
            <span className={styles.miniLabel}>{pct}%</span>
          </div>

          <ul className={styles.taskList}>
            {day.tasks
              .sort((a, b) => a.orderIndex - b.orderIndex)
              .map(task => (
                <li key={task.id}>
                  <ChecklistItem
                    task={task}
                    checked={checkedTasks.has(task.id)}
                    onChange={handleCheck}
                  />
                </li>
              ))}
          </ul>

          {day.infoTabs && day.infoTabs.length > 0 && (
            <InfoTabs tabs={day.infoTabs} />
          )}
        </div>
      </div>
    </article>
  )
}
