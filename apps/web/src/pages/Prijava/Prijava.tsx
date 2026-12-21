import { useState } from "react";
import type { FormEvent } from "react";
import { prijavi } from "./prijavaApi";
import { dohvatiKorisnika, odjava, spremiPrijavu } from "../../sesija";
import styles from "../ZahtjevOpg/ZahtjevOpg.module.css";
import boje from "./Prijava.module.css";

export default function Prijava() {
  const [email, setEmail] = useState("");
  const [lozinka, setLozinka] = useState("");
  const [greska, setGreska] = useState("");
  const [salje, setSalje] = useState(false);
  const prijavljen = dohvatiKorisnika();

  async function posalji(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (salje) return;

    const cistiEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cistiEmail) || !lozinka) {
      setGreska("Upiši ispravnu e-mail adresu i lozinku.");
      return;
    }

    setGreska("");
    setSalje(true);
    try {
      const rezultat = await prijavi(cistiEmail, lozinka);
      if (rezultat.ok) {
        spremiPrijavu(rezultat.token, rezultat.korisnik);
        window.location.href = "/";
        return;
      }
      setGreska(rezultat.poruka);
    } catch {
      setGreska("Prijava nije uspjela. Provjeri internetsku vezu i pokušaj ponovno.");
    }
    setSalje(false);
  }

  const panel = (
    <aside className={`${styles.panel} ${boje.panel}`}>
      <p className={styles.slogan}>Dobro došli natrag</p>
      <p className={styles.podslogan}>Prijavi se i nastavi kupovati domaće.</p>
    </aside>
  );

  if (prijavljen) {
    return (
      <main className={`${styles.stranica} ${boje.stranica}`}>
        {panel}
        <section className={`${styles.sadrzaj} ${styles.potvrda} ${boje.sadrzaj}`}>
          <h1>Već si prijavljen/a</h1>
          <p>
            Prijavljen/a si kao <strong>{prijavljen.firstName} {prijavljen.lastName}</strong>.
          </p>
          <a href="/" className={`${styles.gumb} ${boje.gumbPoveznica}`}>Na početnu</a>
          <button type="button" className={styles.gumb} onClick={odjava}>Odjava</button>
        </section>
      </main>
    );
  }

  return (
    <main className={`${styles.stranica} ${boje.stranica}`}>
      {panel}
      <form className={`${styles.sadrzaj} ${boje.sadrzaj}`} onSubmit={posalji} noValidate>
        <h1>Prijava</h1>
        <p className={styles.uvod}>
          Nemaš račun? <a href="/registracija">Registriraj se</a>
        </p>

        <div className={boje.polja}>
          <div className={styles.polje}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className={styles.polje}>
            <label htmlFor="lozinka">Lozinka</label>
            <input
              id="lozinka"
              name="lozinka"
              type="password"
              autoComplete="current-password"
              value={lozinka}
              onChange={(e) => setLozinka(e.target.value)}
            />
          </div>
        </div>

        {greska && (
          <p className={styles.opcaGreska} role="alert">
            {greska}
          </p>
        )}

        <button type="submit" className={styles.gumb} disabled={salje}>
          {salje ? "Prijava..." : "Prijavi se"}
        </button>
      </form>
    </main>
  );
}
