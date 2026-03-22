import Image from 'next/image'
import styles from './TripHero.module.css'

export default function TripHero() {
  return (
    <section className={styles.hero} aria-label="Hero del itinerario">
      <Image
        src="/images/cataratas.jpg"
        alt="Cataratas del Iguazú"
        fill
        priority
        className={styles.image}
        sizes="100vw"
      />
      <div className={styles.darkOverlay} />
      <div className={styles.textOverlay}>
        <p className={styles.eyebrow}>4 personas · Abril 2026</p>
        <h2 className={styles.title}>
          Nuestro <em>Itinerario</em>
        </h2>
      </div>
    </section>
  )
}
