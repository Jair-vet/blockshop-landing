import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Precision.module.css'

gsap.registerPlugin(ScrollTrigger)

export function Precision() {
  const sectionRef = useRef<HTMLElement>(null)
  const bladeRef = useRef<SVGLineElement>(null)
  const sparkGroupRef = useRef<SVGGElement>(null)
  const blockLeftRef = useRef<SVGRectElement>(null)
  const blockRightRef = useRef<SVGRectElement>(null)
  const measureRef = useRef<SVGGElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const blade = bladeRef.current
    const sparkGroup = sparkGroupRef.current
    const blockLeft = blockLeftRef.current
    const blockRight = blockRightRef.current
    const measure = measureRef.current
    if (!blade || !sparkGroup || !blockLeft || !blockRight || !measure) return

    const runAnimation = () => {
      if (tlRef.current) tlRef.current.kill()

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 })
      tlRef.current = tl

      // Reset
      tl.set(blade, { x: -320, opacity: 0 })
      tl.set(blockLeft, { scaleX: 1, transformOrigin: 'right center' })
      tl.set(blockRight, { scaleX: 1, transformOrigin: 'left center' })
      tl.set(sparkGroup.children, { opacity: 0, scale: 0 })
      tl.set(measure, { opacity: 0 })

      // Blade aparece
      tl.to(blade, { opacity: 1, duration: 0.3 })

      // Blade entra desde la izquierda cortando
      tl.to(blade, {
        x: 0,
        duration: 1.4,
        ease: 'power2.inOut',
      })

      // Sparks en el momento del corte (mitad del recorrido)
      tl.to(
        sparkGroup.children,
        {
          opacity: 1,
          scale: 1,
          stagger: 0.04,
          duration: 0.15,
          ease: 'power2.out',
        },
        '-=0.7'
      )

      tl.to(
        sparkGroup.children,
        {
          opacity: 0,
          y: -15,
          stagger: 0.04,
          duration: 0.35,
          ease: 'power2.in',
        },
        '-=0.4'
      )

      // Los bloques se separan al finalizar el corte
      tl.to(
        blockLeft,
        { x: -18, duration: 0.5, ease: 'power3.out' },
        '-=0.1'
      )
      tl.to(
        blockRight,
        { x: 18, duration: 0.5, ease: 'power3.out' },
        '<'
      )

      // Blade sale
      tl.to(blade, { x: 320, opacity: 0, duration: 0.4, ease: 'power2.in' }, '-=0.2')

      // Medición aparece
      tl.to(measure, { opacity: 1, duration: 0.4 }, '+=0.3')
      tl.to(measure, { opacity: 0, duration: 0.3 }, '+=1.5')

      // Los bloques vuelven
      tl.to([blockLeft, blockRight], {
        x: 0,
        duration: 0.4,
        ease: 'power2.inOut',
      }, '+=0.2')
    }

    // Iniciar cuando la sección sea visible
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      once: false,
      onEnter: runAnimation,
    })

    return () => {
      tlRef.current?.kill()
      trigger.kill()
    }
  }, [])

  return (
    <section id="precision" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.text}>
            <span className={styles.label}>01 — Precisión</span>
            <h2 className={styles.title}>Corte<br />milimétrico</h2>
            <p className={styles.body}>
              Cada pieza pasa por un proceso de corte de alta precisión con tolerancias de ±0.1mm.
              El resultado: ensamblajes perfectos, sin holguras, sin esfuerzo.
            </p>
            <ul className={styles.specs} aria-label="Especificaciones técnicas">
              <li><span>Tolerancia</span><strong>±0.1mm</strong></li>
              <li><span>Material</span><strong>ABS Premium</strong></li>
              <li><span>Control QA</span><strong>100% piezas</strong></li>
            </ul>
          </div>

          <div className={styles.visual} aria-label="Animación de corte de precisión">
            <svg
              className={styles.svg}
              viewBox="-180 -120 360 240"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Fondo grid */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                </pattern>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect x="-180" y="-120" width="360" height="240" fill="url(#grid)" />

              {/* Bloque izquierdo */}
              <rect
                ref={blockLeftRef}
                x="-100"
                y="-35"
                width="100"
                height="70"
                rx="2"
                fill="#2a2a2a"
                stroke="#444"
                strokeWidth="1"
              />
              {/* Studs bloque izquierdo */}
              {[-80, -60, -40, -20].map((x) => (
                <circle key={x} cx={x} cy={-35} r="5" fill="#333" stroke="#555" strokeWidth="0.5" />
              ))}

              {/* Bloque derecho */}
              <rect
                ref={blockRightRef}
                x="0"
                y="-35"
                width="100"
                height="70"
                rx="2"
                fill="#2a2a2a"
                stroke="#444"
                strokeWidth="1"
              />
              {/* Studs bloque derecho */}
              {[20, 40, 60, 80].map((x) => (
                <circle key={x} cx={x} cy={-35} r="5" fill="#333" stroke="#555" strokeWidth="0.5" />
              ))}

              {/* Línea de corte (guía) */}
              <line x1="0" y1="-80" x2="0" y2="80" stroke="rgba(230,57,70,0.15)" strokeWidth="1" strokeDasharray="4 4" />

              {/* Sparks */}
              <g ref={sparkGroupRef}>
                {[
                  { cx: -8, cy: -40, r: 2 },
                  { cx: 5, cy: -50, r: 1.5 },
                  { cx: -15, cy: -30, r: 1 },
                  { cx: 12, cy: -25, r: 2 },
                  { cx: -3, cy: -55, r: 1.5 },
                  { cx: 8, cy: -60, r: 1 },
                  { cx: -20, cy: -20, r: 1.5 },
                  { cx: 18, cy: -45, r: 1 },
                ].map(({ cx, cy, r }, i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} fill="#e63946" filter="url(#glow)" />
                ))}
              </g>

              {/* Blade — cuchilla */}
              <line
                ref={bladeRef}
                x1="0"
                y1="-100"
                x2="0"
                y2="100"
                stroke="#e63946"
                strokeWidth="2"
                filter="url(#glow)"
              />

              {/* Measurement indicator */}
              <g ref={measureRef}>
                <line x1="-100" y1="60" x2="100" y2="60" stroke="#e63946" strokeWidth="0.8" />
                <line x1="-100" y1="55" x2="-100" y2="65" stroke="#e63946" strokeWidth="0.8" />
                <line x1="100" y1="55" x2="100" y2="65" stroke="#e63946" strokeWidth="0.8" />
                <text x="0" y="80" textAnchor="middle" fill="#e63946" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700">
                  ±0.1mm
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
