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

// Adapter to make PreTripTask compatible with Task interface for ChecklistItem
function preTaskToTask(t: PreTripTask) {
  return { id: t.id, text: t.text, orderIndex: t.orderIndex }
}

export default function PreTripChecklist({
  groups,
  userId,
  initialProgress,
}: PreTripChecklistProps) {
  const [isSectionOpen, setIsSectionOpen] = useState(false)
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set())
  const [checkedTasks, setCheckedTasks] = useState<Set<string>>(() => {
    const s = new Set<string>()
    initialProgress.forEach(p => { if (p.isCompleted) s.add(p.preTaskId) })
    return s
  })

  const allTasks = groups.flatMap(g => g.tasks)
  const totalPre = allTasks.length
  const checkedPre = allTasks.filter(t => checkedTasks.has(t.id)).length

  const toggleSection = () => setIsSectionOpen(prev => !prev)

  const toggleGroup = (groupId: string) => {
    setOpenGroups(prev => {
      const next = new Set(prev)
      next.has(groupId) ? next.delete(groupId) : next.add(groupId)
      return next
    })
  }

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
    <section className={`${styles.section}${isSectionOpen ? ` ${styles.open}` : ''}`}>
      <button
        className={styles.sectionHeader}
        onClick={toggleSection}
        aria-expanded={isSectionOpen}
        aria-controls="pre-trip-body"
      >
        <div className={styles.sectionMeta}>
          <span className={styles.sectionTitle}>📋 Checklist Pre-Viaje</span>
          <span className={styles.sectionSub}>Antes de salir de casa</span>
        </div>
        <span className={styles.badge}>{checkedPre}/{totalPre}</span>
        <span className={styles.chevron} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      <div id="pre-trip-body" className={styles.body} aria-hidden={!isSectionOpen}>
        <div className={styles.bodyInner}>
          {groups
            .sort((a, b) => a.orderIndex - b.orderIndex)
            .map(group => {
              const isGroupOpen = openGroups.has(group.id)
              const groupChecked = group.tasks.filter(t => checkedTasks.has(t.id)).length
              const groupTotal = group.tasks.length

              return (
                <div
                  key={group.id}
                  className={`${styles.group}${isGroupOpen ? ` ${styles.groupOpen}` : ''}`}
                >
                  <div
                    className={styles.groupHeader}
                    onClick={() => toggleGroup(group.id)}
                    role="button"
                    aria-expanded={isGroupOpen}
                  >
                    <span className={styles.groupTitle}>
                      <span>{group.emoji}</span>
                      {group.title}
                    </span>
                    <span className={styles.groupProgress}>
                      {groupChecked}/{groupTotal}
                    </span>
                  </div>

                  <div className={styles.groupBody}>
                    <ul className={styles.taskList}>
                      {group.tasks
                        .sort((a, b) => a.orderIndex - b.orderIndex)
                        .map(task => (
                          <li key={task.id}>
                            <ChecklistItem
                              task={preTaskToTask(task)}
                              checked={checkedTasks.has(task.id)}
                              onChange={handleCheck}
                            />
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              )
            })}
        </div>
      </div>
    </section>
  )
}
