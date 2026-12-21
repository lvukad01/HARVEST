import KorisnikIzbornik from "./KorisnikIzbornik";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.sadrzaj}>
        <a className={styles.logo} href="/">
          <img src="/logo.png" alt="" className={styles.logoIkona} />
          HARVEST
        </a>
        <KorisnikIzbornik />
      </div>
    </header>
  );
}
