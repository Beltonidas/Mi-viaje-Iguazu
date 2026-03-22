'use client'

import styles from './GlobalProgress.module.css'

interface GlobalProgressProps {
  totalChecked: number
  totalTasks: number
}

export default function GlobalProgress({ totalChecked, totalTasks }: GlobalProgressProps) {
  const pct = totalTasks > 0 ? Math.round((totalChecked / totalTasks) * 100) : 0
  const isComplete = pct === 100

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.label}>Progreso del viaje</span>
        <span className={styles.stats}>
          <strong>{totalChecked}</strong> / {totalTasks} tareas
        </span>
      </div>
      <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% completado`}>
        <div
          className={`${styles.bar}${isComplete ? ` ${styles.complete}` : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
