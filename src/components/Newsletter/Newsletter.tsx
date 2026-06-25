import { useEffect, useRef, useState } from 'react'
import { useFormValidation } from '../../hooks/useFormValidation'
import { animateNewsletterSection } from '../../animations/gsapTimelines'
import styles from './Newsletter.module.css'

export function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null)
  const { values, handleChange, handleSubmit, reset } = useFormValidation()
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return
    animateNewsletterSection(sectionRef.current)
  }, [])

  const onValid = (email: string) => {
    console.info('[Newsletter] Email registrado:', email)
    setSent(true)
    reset()
  }

  return (
    <section id="newsletter" ref={sectionRef} className={styles.newsletter}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <span className={styles.label}>Newsletter</span>
            <h2 className={styles.title}>Primero en enterarte</h2>
            <p className={styles.subtitle}>
              Nuevos lanzamientos, ediciones limitadas y acceso anticipado.
            </p>
          </div>

          {sent ? (
            <div className={styles.success} role="status" aria-live="polite">
              <span>Registrado.</span>
              <p>Te avisaremos cuando lleguen novedades.</p>
            </div>
          ) : (
            <form
              className={styles.form}
              onSubmit={(e) => handleSubmit(e, onValid)}
              noValidate
              aria-label="Formulario de suscripción"
            >
              <div className={styles.fieldGroup}>
                <label htmlFor="email" className="sr-only">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`${styles.input} ${values.email.error ? styles.inputError : ''}`}
                  placeholder="tu@correo.com"
                  value={values.email.value}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={254}
                  aria-describedby={values.email.error ? 'email-error' : undefined}
                  aria-invalid={!!values.email.error}
                />
                <button type="submit" className={styles.button}>
                  Suscribir
                </button>
              </div>
              {values.email.error && (
                <p id="email-error" className={styles.errorMsg} role="alert">
                  {values.email.error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
