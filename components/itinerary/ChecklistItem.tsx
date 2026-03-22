import type { Task } from '@/types'
import styles from './ChecklistItem.module.css'

interface ChecklistItemProps {
  task: Task
  checked: boolean
  onChange: (id: string, val: boolean) => void
}

export default function ChecklistItem({ task, checked, onChange }: ChecklistItemProps) {
  const handleChange = () => {
    onChange(task.id, !checked)
  }

  return (
    <label
      className={`${styles.item}${checked ? ` ${styles.checked}` : ''}`}
      htmlFor={`task-${task.id}`}
    >
      <input
        id={`task-${task.id}`}
        type="checkbox"
        className={styles.nativeCheck}
        checked={checked}
        onChange={handleChange}
        aria-label={task.text}
      />
      <span className={styles.checkboxVisual} aria-hidden="true">
        <span className={styles.checkmark}>✓</span>
      </span>
      <span className={styles.text}>{task.text}</span>
    </label>
  )
}
