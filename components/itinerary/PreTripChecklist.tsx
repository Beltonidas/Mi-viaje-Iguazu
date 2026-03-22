'use client'

import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { PreTripGroup, PreTripTask, UserPreTripProgress } from '@/types'
import ChecklistItem from './ChecklistItem'
import styles from './PreTripChecklist.module.css'

interface PreTripChecklistProps {
  groups: PreTripGroup[]
  userId: string
  initialProgress: UserPreTripProgress[]
}

function preTaskToTask(t: PreTripTask) {
  return { id: t.id, text: t.text, orderIndex: t.orderIndex }
}

export default function PreTripChecklist({
  groups,
  userId,
  initialProgress,
}: PreTripChecklistProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [checkedTasks, setCheckedTasks] = useState<Set<string>>(() => {
    const s = new Set<string>()
    initialProgress.forEach(p => { if (p.isCompleted) s.add(p.preTaskId) })
    return s
  })

  const handleCheck = useCallback(async (taskId: string, isCompleted: boolean) => {
    setCheckedTasks(prev => {
      const next = new Set(prev)
      isCompleted ? next.add(taskId) : next.delete(taskId)
      return next
    })

    const supabase = createClient()
    await supabase
      .from('user_pre_trip_progress')
      .upsert(
        {
          user_id: userId,
          pre_trip_task_id: taskId,
          is_completed: isCompleted,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,pre_trip_task_id' }
      )
  }, [userId])

  return (
    <div className={styles.sectionWrapper}>
      <div className={styles.sectionEyebrow}>Antes de partir</div>
      <div className={styles.sectionTitle}>Checklist pre-viaje</div>

      <div className={styles.preSection}>
        <div className={styles.preHeader} onClick={() => setIsOpen(prev => !prev)}>
          <div className={styles.preHeaderText}>
            <div className={styles.preEyebrow}>Verificar antes de salir</div>
            <div className={styles.preTitle}>Checklist operativo</div>
          </div>
          <div className={`${styles.preChevron}${isOpen ? ` ${styles.preChevronOpen}` : ''}`}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M5 7l4 4 4-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className={`${styles.preBody}${isOpen ? ` ${styles.preBodyOpen}` : ''}`}>
          <div className={styles.preBodyInner}>
            {groups
              .sort((a, b) => a.orderIndex - b.orderIndex)
              .map(group => (
                <div key={group.id} className={styles.preGroup}>
                  <div className={styles.preGroupTitle}>
                    {group.emoji} {group.title}
                  </div>
                  <div className={styles.checklist}>
                    {group.tasks
                      .sort((a, b) => a.orderIndex - b.orderIndex)
                      .map(task => (
                        <ChecklistItem
                          key={task.id}
                          task={preTaskToTask(task)}
                          checked={checkedTasks.has(task.id)}
                          onChange={handleCheck}
                        />
                      ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
