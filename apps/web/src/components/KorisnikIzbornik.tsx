import { useEffect, useState } from "react";
import { dohvatiKorisnika, odjava, provjeriPrijavu } from "../sesija";
import type { Korisnik } from "../sesija";
import styles from "./Navbar.module.css";

// Desni dio Navbara: "Prijava / Registracija" ili ime korisnika (vodi na profil) i gumb "Odjava"
export default function KorisnikIzbornik() {
  const [korisnik, setKorisnik] = useState<Korisnik | null>(dohvatiKorisnika);

  useEffect(() => {
    provjeriPrijavu().then(setKorisnik);
  }, []);

  if (!korisnik) {
    return (
      <nav className={styles.poveznice} aria-label="Korisnički račun">
        <a className={styles.prijava} href="/prijava">
          Prijava
        </a>
        <a className={styles.registracija} href="/registracija">
          Registracija
        </a>
      </nav>
    );
  }

  return (
    <nav className={styles.poveznice} aria-label="Korisnički račun">
      <a className={styles.prijava} href="/profil" title="Moj profil">
        <span className={styles.ime}>
          {korisnik.firstName} {korisnik.lastName}
        </span>
        <span className={styles.kratko}>Profil</span>
      </a>
      <button type="button" className={styles.registracija} onClick={odjava}>
        Odjava
      </button>
    </nav>
  );
}
