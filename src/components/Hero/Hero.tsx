import { useEffect, useRef } from 'react'
import { AssemblyScene } from '../../scenes/AssemblyScene'
import { animateHeroEntrance } from '../../animations/gsapTimelines'
import styles from './Hero.module.css'

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<AssemblyScene | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return
    sceneRef.current = new AssemblyScene({ canvas: canvasRef.current })
    return () => sceneRef.current?.destroy()
  }, [])

  useEffect(() => {
    if (!containerRef.current) return
    animateHeroEntrance(containerRef.current)
  }, [])

  return (
    <section id="hero" className={styles.hero}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.content} ref={containerRef}>
        <span className={styles.eyebrow} aria-label="Categoría">
          Juegos de Ensamblaje
        </span>
        <h1 className={styles.title}>
          Construye tu<br />
          <span className={styles.titleAccent}>mundo</span>
        </h1>
        <p className={styles.subtitle}>
          Piezas únicas. Posibilidades infinitas. Universos ensamblados pieza por pieza.
        </p>
        <a href="#features" className={styles.cta}>
          Explorar colección
        </a>
      </div>
      <a href="#about" className={styles.scrollIndicator} aria-label="Ir a la siguiente sección">
        <span />
      </a>
    </section>
  )
}
