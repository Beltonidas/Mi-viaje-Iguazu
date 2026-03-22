import styles from './TripMeta.module.css'

export default function TripMeta() {
  return (
    <div className={styles.tripMeta}>
      <div className={styles.metaItem}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="7" r="6" stroke="#A0714F" strokeWidth="1.5" />
          <path d="M7 4v3.5l2 1" stroke="#A0714F" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div>
          <span className={styles.metaLabel}>Salida </span>
          <strong className={styles.metaValue}>Vie 3 ABR · 11:00</strong>
        </div>
      </div>
      <div className={styles.metaItem}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1.5L8.8 5.2l4.2.6-3 3 .7 4.2L7 10.8l-3.7 2 .7-4.2-3-3 4.2-.6L7 1.5z" stroke="#A0714F" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
        <div>
          <span className={styles.metaLabel}>Regreso </span>
          <strong className={styles.metaValue}>Mar 7 ABR · noche</strong>
        </div>
      </div>
    </div>
  )
}
