'use client'

import styles from './CompletionModal.module.css'

interface CompletionModalProps {
  show: boolean
  onClose: () => void
}

export default function CompletionModal({ show, onClose }: CompletionModalProps) {
  if (!show) return null

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.card} onClick={e => e.stopPropagation()}>
        <div className={styles.emoji}>🎉</div>
        <div className={styles.title}>¡Viaje completado!</div>
        <div className={styles.text}>
          Tacharon todo el itinerario. ¡Misión cumplida, exploradores de la selva!
          <br /><br />
          Iguazú ya forma parte de su historia.
        </div>
        <button className={styles.btn} onClick={onClose}>
          ¡Increíble! Cerrar
        </button>
      </div>
    </div>
  )
}
