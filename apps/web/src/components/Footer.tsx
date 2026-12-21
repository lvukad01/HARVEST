import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.sadrzaj}>
        <section>
          <h2>HARVEST</h2>
          <p>
            Web-aplikacija koja povezuje obiteljska poljoprivredna gospodarstva i kupce svježih,
            domaćih proizvoda.
          </p>
          <p>© 2026 HARVEST</p>
          <p className={styles.zasluge}>
            <a
              href="https://www.flaticon.com/free-icons/leaf"
              title="leaf icons"
              target="_blank"
              rel="noreferrer"
            >
              Leaf icons created by Magnific - Flaticon
            </a>
          </p>
        </section>

        <nav aria-label="Podnožje">
          <h2>Stranice</h2>
          <div className={styles.poveznice}>
            <a href="/">Katalog proizvoda</a>
            <a href="/prijava">Prijava</a>
            <a href="/registracija">Registracija kupca</a>
            <a href="/registracija-opg">Registracija OPG-a</a>
          </div>
        </nav>
      </div>
    </footer>
  );
}
