import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { azurirajKorisnika, dohvatiToken } from "../../sesija";
import type { Korisnik } from "../../sesija";
import { dohvatiProfil, promijeniLozinku, spremiPodatke } from "./profilApi";
import styles from "../ZahtjevOpg/ZahtjevOpg.module.css";
import boje from "./Profil.module.css";

interface Poruka {
  ok: boolean;
  tekst: string;
}

// Ista pravila kao na backendu (change-password.dto.ts)
function jeDobraLozinka(lozinka: string): boolean {
  return lozinka.length >= 8 && /[A-Za-z]/.test(lozinka) && /\d/.test(lozinka);
}

export default function Profil() {
  const prijavljen = Boolean(dohvatiToken());
  const [profil, setProfil] = useState<Korisnik | null>(null);
  const [greskaUcitavanja, setGreskaUcitavanja] = useState("");

  // Osobni podaci
  const [ime, setIme] = useState("");
  const [prezime, setPrezime] = useState("");
  const [podaciPoruka, setPodaciPoruka] = useState<Poruka | null>(null);
  const [spremaPodatke, setSpremaPodatke] = useState(false);

  // Promjena lozinke
  const [trenutna, setTrenutna] = useState("");
  const [nova, setNova] = useState("");
  const [potvrda, setPotvrda] = useState("");
  const [lozinkaPoruka, setLozinkaPoruka] = useState<Poruka | null>(null);
  const [mijenjaLozinku, setMijenjaLozinku] = useState(false);

  useEffect(() => {
    if (!prijavljen) return;
    dohvatiProfil()
      .then((rezultat) => {
        if (rezultat.ok) {
          setProfil(rezultat.podaci);
          setIme(rezultat.podaci.firstName);
          setPrezime(rezultat.podaci.lastName);
        } else {
          setGreskaUcitavanja(rezultat.poruka);
        }
      })
      .catch(() => setGreskaUcitavanja("Profil se nije učitao. Provjeri internetsku vezu."));
  }, [prijavljen]);

  async function spremiOsobnePodatke(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (spremaPodatke) return;

    const cistoIme = ime.trim();
    const cistoPrezime = prezime.trim();
    if (!cistoIme || !cistoPrezime) {
      setPodaciPoruka({ ok: false, tekst: "Ime i prezime ne smiju biti prazni." });
      return;
    }
    if (cistoIme.length > 50 || cistoPrezime.length > 50) {
      setPodaciPoruka({ ok: false, tekst: "Ime i prezime mogu imati najviše 50 znakova." });
      return;
    }

    setPodaciPoruka(null);
    setSpremaPodatke(true);
    try {
      const rezultat = await spremiPodatke(cistoIme, cistoPrezime);
      if (rezultat.ok) {
        setProfil(rezultat.podaci);
        setIme(rezultat.podaci.firstName);
        setPrezime(rezultat.podaci.lastName);
        azurirajKorisnika(rezultat.podaci);
        setPodaciPoruka({ ok: true, tekst: "Podaci su spremljeni." });
      } else {
        setPodaciPoruka({ ok: false, tekst: rezultat.poruka });
      }
    } catch {
      setPodaciPoruka({ ok: false, tekst: "Spremanje nije uspjelo. Provjeri internetsku vezu." });
    } finally {
      setSpremaPodatke(false);
    }
  }

  async function spremiLozinku(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mijenjaLozinku) return;

    let greska = "";
    if (!trenutna) greska = "Upiši trenutnu lozinku.";
    else if (!jeDobraLozinka(nova))
      greska = "Nova lozinka mora imati najmanje 8 znakova, barem jedno slovo i jedan broj.";
    else if (nova !== potvrda) greska = "Nove lozinke se ne podudaraju.";
    else if (nova === trenutna) greska = "Nova lozinka mora se razlikovati od trenutne.";
    if (greska) {
      setLozinkaPoruka({ ok: false, tekst: greska });
      return;
    }

    setLozinkaPoruka(null);
    setMijenjaLozinku(true);
    try {
      const rezultat = await promijeniLozinku(trenutna, nova);
      if (rezultat.ok) {
        setTrenutna("");
        setNova("");
        setPotvrda("");
        setLozinkaPoruka({ ok: true, tekst: "Lozinka je promijenjena." });
      } else {
        setLozinkaPoruka({ ok: false, tekst: rezultat.poruka });
      }
    } catch {
      setLozinkaPoruka({ ok: false, tekst: "Promjena nije uspjela. Provjeri internetsku vezu." });
    } finally {
      setMijenjaLozinku(false);
    }
  }

  const poruka = (p: Poruka | null) =>
    p &&
    (p.ok ? (
      <p className={boje.uspjeh} role="status">
        {p.tekst}
      </p>
    ) : (
      <p className={styles.opcaGreska} role="alert">
        {p.tekst}
      </p>
    ));

  const panel = (
    <aside className={`${styles.panel} ${boje.panel}`}>
      <p className={styles.slogan}>Tvoj profil</p>
      <p className={styles.podslogan}>Promijeni svoje podatke ili lozinku.</p>
    </aside>
  );

  let sadrzaj;
  if (!prijavljen) {
    sadrzaj = (
      <>
        <h1>Profil</h1>
        <p>Za uređivanje profila moraš biti prijavljen/a.</p>
        <a href="/prijava" className={`${styles.gumb} ${boje.gumbPoveznica}`}>Prijavi se</a>
      </>
    );
  } else if (greskaUcitavanja) {
    sadrzaj = (
      <>
        <h1>Profil</h1>
        <p className={styles.opcaGreska} role="alert">
          {greskaUcitavanja}
        </p>
      </>
    );
  } else if (!profil) {
    sadrzaj = (
      <>
        <h1>Profil</h1>
        <p>Učitavanje...</p>
      </>
    );
  } else {
    sadrzaj = (
      <>
        <h1>Profil</h1>

        <form className={boje.forma} onSubmit={spremiOsobnePodatke} noValidate>
          <h2>Osobni podaci</h2>
          <div className={styles.polje}>
            <label htmlFor="ime">Ime</label>
            <input id="ime" value={ime} onChange={(e) => setIme(e.target.value)} autoComplete="given-name" />
          </div>
          <div className={styles.polje}>
            <label htmlFor="prezime">Prezime</label>
            <input id="prezime" value={prezime} onChange={(e) => setPrezime(e.target.value)} autoComplete="family-name" />
          </div>
          <div className={styles.polje}>
            <label htmlFor="email">E-mail</label>
            <input id="email" value={profil.email} disabled aria-describedby="email-napomena" />
            <p id="email-napomena" className={boje.napomena}>E-mail se ne može mijenjati.</p>
          </div>
          {poruka(podaciPoruka)}
          <button type="submit" className={styles.gumb} disabled={spremaPodatke}>
            {spremaPodatke ? "Spremanje..." : "Spremi podatke"}
          </button>
        </form>

        <form className={boje.forma} onSubmit={spremiLozinku} noValidate>
          <h2>Promjena lozinke</h2>
          <div className={styles.polje}>
            <label htmlFor="trenutna">Trenutna lozinka</label>
            <input id="trenutna" type="password" value={trenutna} onChange={(e) => setTrenutna(e.target.value)} autoComplete="current-password" />
          </div>
          <div className={styles.polje}>
            <label htmlFor="nova">Nova lozinka</label>
            <input id="nova" type="password" value={nova} onChange={(e) => setNova(e.target.value)} autoComplete="new-password" placeholder="Najmanje 8 znakova, slovo i broj" />
          </div>
          <div className={styles.polje}>
            <label htmlFor="potvrda">Ponovi novu lozinku</label>
            <input id="potvrda" type="password" value={potvrda} onChange={(e) => setPotvrda(e.target.value)} autoComplete="new-password" />
          </div>
          {poruka(lozinkaPoruka)}
          <button type="submit" className={styles.gumb} disabled={mijenjaLozinku}>
            {mijenjaLozinku ? "Spremanje..." : "Promijeni lozinku"}
          </button>
        </form>
      </>
    );
  }

  return (
    <main className={`${styles.stranica} ${boje.stranica}`}>
      {panel}
      <section className={`${styles.sadrzaj} ${boje.sadrzaj}`}>{sadrzaj}</section>
    </main>
  );
}
