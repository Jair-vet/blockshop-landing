import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.logo}>
            <span className={styles.logoAccent}>BLOCK</span>SHOP
          </span>
          <p className={styles.copy}>© {YEAR} BlockShop. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
