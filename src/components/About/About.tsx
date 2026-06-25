import { useEffect, useRef } from 'react'
import { useParallax } from '../../hooks/useParallax'
import { animateAboutSection } from '../../animations/gsapTimelines'
import styles from './About.module.css'

const STATS = [
  { value: '200+', label: 'Piezas por set' },
  { value: '12', label: 'Colecciones' },
  { value: '50K', label: 'Constructores' },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useParallax(bgRef, { speed: -0.4 })

  useEffect(() => {
    if (!sectionRef.current) return
    animateAboutSection(sectionRef.current)
  }, [])

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={styles.bgShape} ref={bgRef} aria-hidden="true" />
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.text}>
            <span className={styles.label}>Nuestra filosofía</span>
            <h2 className={styles.title}>
              Cada pieza cuenta.<br />Cada conexión importa.
            </h2>
            <p className={styles.body}>
              Diseñamos experiencias de ensamblaje que despiertan la creatividad. Desde sets
              minimalistas hasta arquitecturas complejas, cada producto está pensado para
              que construir sea tan satisfactorio como el resultado final.
            </p>
            <div className={styles.stats} role="list">
              {STATS.map(({ value, label }) => (
                <div key={label} className={styles.stat} role="listitem">
                  <span className={styles.statValue}>{value}</span>
                  <span className={styles.statLabel}>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.grid3d}>
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className={styles.cube}
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </div>
            <div className={styles.visualLine} />
          </div>
        </div>
      </div>
    </section>
  )
}
