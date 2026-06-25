import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Modular.module.css'

gsap.registerPlugin(ScrollTrigger)

// Configuración de los bloques
const BLOCKS = [
  { id: 'b1', color: '#e63946', width: 4, row: 0, col: 0 },
  { id: 'b2', color: '#2a2a2a', width: 2, row: 0, col: 4 },
  { id: 'b3', color: '#3a3a3a', width: 2, row: 0, col: 6 },
  { id: 'b4', color: '#4a4a4a', width: 4, row: 1, col: 0 },
  { id: 'b5', color: '#e63946', width: 2, row: 1, col: 4 },
  { id: 'b6', color: '#2a2a2a', width: 2, row: 1, col: 6 },
  { id: 'b7', color: '#3a3a3a', width: 2, row: 2, col: 0 },
  { id: 'b8', color: '#4a4a4a', width: 4, row: 2, col: 2 },
  { id: 'b9', color: '#e63946', width: 2, row: 2, col: 6 },
]

const UNIT = 40  // px por unidad

export function Modular() {
  const sectionRef = useRef<HTMLElement>(null)
  const blocksContainerRef = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const container = blocksContainerRef.current
    if (!container) return

    const runAnimation = () => {
      if (tlRef.current) tlRef.current.kill()

      const blockEls = Array.from(container.querySelectorAll('[data-block]'))

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 })
      tlRef.current = tl

      // Reset: todos arriba, invisibles
      tl.set(blockEls, {
        y: -200,
        opacity: 0,
        scale: 0.8,
      })

      // Caen uno por uno con rebote
      tl.to(blockEls, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: {
          each: 0.18,
          from: 'random',
        },
        ease: 'bounce.out',
      })

      // Flash de "snap" en cada bloque
      tl.to(
        blockEls,
        {
          boxShadow: '0 0 0 2px #e63946, 0 0 12px rgba(230,57,70,0.6)',
          duration: 0.15,
          stagger: {
            each: 0.18,
            from: 'random',
          },
          ease: 'none',
        },
        '<0.4'
      )

      tl.to(
        blockEls,
        {
          boxShadow: '0 0 0 0px transparent',
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
        },
        '+=0.2'
      )

      // Pausa visible y luego desvanece
      tl.to(blockEls, {
        opacity: 0,
        y: 20,
        scale: 0.95,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.in',
      }, '+=2')
    }

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: runAnimation,
    })

    return () => {
      tlRef.current?.kill()
      trigger.kill()
    }
  }, [])

  return (
    <section id="modular" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          {/* Visual primero en esta sección */}
          <div className={styles.visual} aria-label="Animación de bloques Lego encajando">
            <div className={styles.baseplate} aria-hidden="true">
              <div className={styles.baseplateStuds}>
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className={styles.stud} />
                ))}
              </div>
              <div
                ref={blocksContainerRef}
                className={styles.blocksContainer}
              >
                {BLOCKS.map((b) => (
                  <div
                    key={b.id}
                    data-block={b.id}
                    className={styles.block}
                    style={{
                      backgroundColor: b.color,
                      width: b.width * UNIT - 4,
                      left: b.col * UNIT + 2,
                      top: b.row * UNIT * 0.65 + 2,
                    }}
                  >
                    {/* Studs en cada bloque */}
                    {Array.from({ length: b.width }).map((_, j) => (
                      <div
                        key={j}
                        className={styles.blockStud}
                        style={{
                          backgroundColor: b.color === '#e63946'
                            ? '#c62a35'
                            : b.color === '#2a2a2a' ? '#1a1a1a' : '#333',
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.text}>
            <span className={styles.label}>02 — Modular</span>
            <h2 className={styles.title}>Todo<br />encaja</h2>
            <p className={styles.body}>
              Nuestro sistema modular garantiza compatibilidad total entre colecciones.
              Cada pieza está diseñada para conectar con cualquier otra del catálogo BlockShop.
            </p>
            <ul className={styles.specs} aria-label="Características del sistema modular">
              <li><span>Compatibilidad</span><strong>100% colecciones</strong></li>
              <li><span>Sistema</span><strong>Universal Stud 2.0</strong></li>
              <li><span>Conexiones</span><strong>360° omnidireccional</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
