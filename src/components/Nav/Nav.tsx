import { useScrollPosition } from '../../hooks/useScrollPosition'
import styles from './Nav.module.css'

const LINKS = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Colección', href: '#features' },
  { label: 'Contacto', href: '#newsletter' },
]

export function Nav() {
  const scrollY = useScrollPosition()
  const isScrolled = scrollY > 50

  return (
    <nav className={`${styles.nav} ${isScrolled ? styles.scrolled : ''}`} aria-label="Navegación principal">
      <div className={styles.inner}>
        <a href="#hero" className={styles.logo} aria-label="Game Shop inicio">
          <span className={styles.logoAccent}>BLOCK</span>SHOP
        </a>
        <ul className={styles.links} role="list">
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={styles.link}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
