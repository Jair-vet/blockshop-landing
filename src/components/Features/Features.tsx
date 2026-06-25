import { useEffect, useRef } from 'react'
import { animateFeaturesOnScroll } from '../../animations/gsapTimelines'
import styles from './Features.module.css'

interface FeatureItem {
  id: number
  num: string
  title: string
  description: string
  href: string
  svgPath: string
}

const FEATURES: FeatureItem[] = [
  {
    id: 1,
    num: '01',
    title: 'Precisión milimétrica',
    description: 'Cada pieza encaja perfectamente. Tolerancias de ±0.1mm garantizan ensamblajes firmes y duraderos.',
    href: '#precision',
    svgPath: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  },
  {
    id: 2,
    num: '02',
    title: 'Diseño modular',
    description: 'Sistemas compatibles entre sí. Combina sets de distintas colecciones sin límites creativos.',
    href: '#modular',
    svgPath: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  },
  {
    id: 3,
    num: '03',
    title: 'Ediciones limitadas',
    description: 'Colaboraciones con diseñadores independientes. Sets únicos, numerados y certificados de origen.',
    href: '#limited',
    svgPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  },
]

export function Features() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    animateFeaturesOnScroll(sectionRef.current)
  }, [])

  return (
    <section id="features" ref={sectionRef} className={styles.features}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>Colección</span>
          <h2 className={styles.title}>Lo que nos distingue</h2>
        </div>
        <div className={styles.grid} role="list">
          {FEATURES.map((f) => (
            <a
              key={f.id}
              href={f.href}
              className={styles.card}
              role="listitem"
              aria-label={`Ver sección ${f.title}`}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardNum} aria-hidden="true">{f.num}</span>
                <svg
                  className={styles.cardIcon}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={f.svgPath} />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardBody}>{f.description}</p>
              <div className={styles.cardLine} aria-hidden="true" />
              <span className={styles.cardCta} aria-hidden="true">
                Ver más
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
