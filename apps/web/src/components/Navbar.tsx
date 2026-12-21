import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.sadrzaj}>
        <a className={styles.logo} href="/">
          HARVEST
        </a>
        <nav className={styles.poveznice} aria-label="Korisnički račun">
          <a className={styles.prijava} href="/prijava">
            Prijava
          </a>
          <a className={styles.registracija} href="/registracija">
            Registracija
          </a>
        </nav>
      </div>
    </header>
  );
}
