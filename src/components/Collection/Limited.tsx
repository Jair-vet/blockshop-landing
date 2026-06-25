import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Limited.module.css'

gsap.registerPlugin(ScrollTrigger)

const EDITIONS = [
  { num: '#001', name: 'Obsidian Mech', pieces: 842, year: '2025' },
  { num: '#002', name: 'Crimson Architect', pieces: 1204, year: '2025' },
  { num: '#003', name: 'Void Sentinel', pieces: 673, year: '2026' },
]

export function Limited() {
  const sectionRef = useRef<HTMLElement>(null)
  const figureRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fig = figureRef.current
    const cardsEl = cardsRef.current
    if (!fig || !cardsEl) return

    const cards = Array.from(cardsEl.querySelectorAll('[data-edition-card]'))

    // Entrada del minifig
    gsap.set(fig, { y: 40, opacity: 0 })
    gsap.set(cards, { y: 30, opacity: 0 })

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(fig, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 })
          gsap.to(cards, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power2.out',
            delay: 0.5,
          })
        },
      })

      // Floating animation on the figure
      gsap.to(fig, {
        y: -10,
        duration: 2.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="limited" ref={sectionRef} className={styles.section}>
      {/* Background decorativo */}
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>03 — Ediciones limitadas</span>
          <h2 className={styles.title}>Arte en<br />cada pieza</h2>
          <p className={styles.subtitle}>
            Colaboraciones únicas con artistas independientes. Cada set es numerado,
            certificado y viene con libro de diseño exclusivo.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Minifig CSS Art */}
          <div className={styles.figureWrap} ref={figureRef} aria-label="Lego minifig edición limitada">
            <div className={styles.figure} aria-hidden="true">
              {/* Cabeza */}
              <div className={styles.head}>
                <div className={styles.visor} />
                <div className={styles.studs}>
                  <div className={styles.stud} />
                </div>
              </div>
              {/* Cuello */}
              <div className={styles.neck} />
              {/* Torso */}
              <div className={styles.torso}>
                <div className={styles.torsoDetail} />
                <div className={styles.badge}>#001</div>
                {/* Brazos */}
                <div className={styles.armLeft} />
                <div className={styles.armRight} />
                <div className={styles.handLeft} />
                <div className={styles.handRight} />
              </div>
              {/* Piernas */}
              <div className={styles.legs}>
                <div className={styles.legLeft} />
                <div className={styles.legRight} />
                <div className={styles.footLeft} />
                <div className={styles.footRight} />
              </div>
            </div>

            {/* Plataforma/base */}
            <div className={styles.base}>
              <div className={styles.baseStuds}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className={styles.baseStud} />
                ))}
              </div>
            </div>

            {/* Etiqueta de edición */}
            <div className={styles.tag}>
              <span>Edición Limitada</span>
              <strong>001 / 500</strong>
            </div>
          </div>

          {/* Edition cards */}
          <div className={styles.editions} ref={cardsRef}>
            <p className={styles.editionsTitle}>Colecciones disponibles</p>
            {EDITIONS.map((ed) => (
              <div
                key={ed.num}
                className={styles.editionCard}
                data-edition-card
              >
                <div className={styles.editionLeft}>
                  <span className={styles.editionNum}>{ed.num}</span>
                  <div>
                    <strong className={styles.editionName}>{ed.name}</strong>
                    <span className={styles.editionYear}>{ed.year}</span>
                  </div>
                </div>
                <div className={styles.editionRight}>
                  <span className={styles.editionPieces}>{ed.pieces.toLocaleString()}</span>
                  <span className={styles.editionPiecesLabel}>piezas</span>
                </div>
              </div>
            ))}

            <div className={styles.ctaRow}>
              <span className={styles.ctaNote}>Próximo lanzamiento: Q3 2026</span>
              <a href="#newsletter" className={styles.ctaBtn}>
                Notifícame
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
