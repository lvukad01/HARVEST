import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Stand from "./Stand";
import { posaljiZahtjev } from "./zahtjevOpgApi";
import type { GreskePolja, Polje, ZahtjevOpgPodaci } from "./zahtjevOpgApi";
import styles from "./ZahtjevOpg.module.css";

const PRAZNA_FORMA: ZahtjevOpgPodaci = {
  ime: "",
  prezime: "",
  email: "",
  lozinka: "",
  naziv: "",
  oib: "",
  adresa: "",
  kontakt: "",
  opis: "",
};

// Provjera kontrolne znamenke OIB-a (ISO 7064, MOD 11,10)
function jeIspravanOib(oib: string): boolean {
  if (!/^\d{11}$/.test(oib)) return false;
  let ostatak = 10;
  for (let i = 0; i < 10; i++) {
    ostatak = (ostatak + Number(oib[i])) % 10;
    if (ostatak === 0) ostatak = 10;
    ostatak = (ostatak * 2) % 11;
  }
  return (11 - ostatak) % 10 === Number(oib[10]);
}

function provjeri(p: ZahtjevOpgPodaci): GreskePolja {
  const g: GreskePolja = {};
  if (!p.ime) g.ime = "Unesi ime.";
  if (!p.prezime) g.prezime = "Unesi prezime.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) g.email = "Unesi ispravnu e-mail adresu.";
  if (p.lozinka.length < 8) g.lozinka = "Lozinka mora imati najmanje 8 znakova.";
  if (!p.naziv) g.naziv = "Unesi naziv OPG-a.";
  if (!/^\d{11}$/.test(p.oib)) g.oib = "OIB mora imati 11 znamenki.";
  else if (!jeIspravanOib(p.oib)) g.oib = "OIB nije ispravan.";
  if (!p.adresa) g.adresa = "Unesi adresu.";
  if (!/^\+?[\d\s/-]{6,}$/.test(p.kontakt)) g.kontakt = "Unesi ispravan broj telefona.";
  return g;
}

// Miče razmake s početka i kraja svih polja osim lozinke
function ocisti(p: ZahtjevOpgPodaci): ZahtjevOpgPodaci {
  return {
    ime: p.ime.trim(),
    prezime: p.prezime.trim(),
    email: p.email.trim(),
    lozinka: p.lozinka,
    naziv: p.naziv.trim(),
    oib: p.oib.trim(),
    adresa: p.adresa.trim(),
    kontakt: p.kontakt.trim(),
    opis: p.opis.trim(),
  };
}

export default function ZahtjevOpg() {
  const [podaci, setPodaci] = useState<ZahtjevOpgPodaci>(PRAZNA_FORMA);
  const [greske, setGreske] = useState<GreskePolja>({});
  const [opcaGreska, setOpcaGreska] = useState("");
  const [salje, setSalje] = useState(false);
  const [poslaniNaziv, setPoslaniNaziv] = useState("");

  function promijeni(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const polje = e.target.name as Polje;
    const vrijednost = e.target.value;
    setPodaci((stari) => ({ ...stari, [polje]: vrijednost }));
    setGreske((stare) => ({ ...stare, [polje]: undefined }));
  }

  async function posalji(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (salje) return;
    setOpcaGreska("");

    const cisti = ocisti(podaci);
    const nove = provjeri(cisti);
    setGreske(nove);
    const prvo = Object.keys(nove)[0];
    if (prvo) {
      document.getElementById(prvo)?.focus();
      return;
    }

    setSalje(true);
    try {
      const rezultat = await posaljiZahtjev(cisti);
      if (rezultat.ok) {
        setPodaci(PRAZNA_FORMA);
        setPoslaniNaziv(cisti.naziv);
      } else {
        setGreske(rezultat.greske);
        setOpcaGreska(rezultat.poruka);
      }
    } catch {
      setOpcaGreska("Slanje nije uspjelo. Provjeri internetsku vezu i pokušaj ponovno.");
    } finally {
      setSalje(false);
    }
  }

  if (poslaniNaziv) {
    return (
      <main className={styles.stranica}>
        <aside className={styles.panel}>
          <p className={styles.slogan}>Štand je skoro spreman</p>
          <Stand naziv={poslaniNaziv} naCekanju />
        </aside>
        <section className={`${styles.sadrzaj} ${styles.potvrda}`} role="status">
          <h1>Zahtjev je poslan</h1>
          <span className={styles.oznaka}>Status: na čekanju</span>
          <p>
            Administrator će pregledati podatke za <strong>{poslaniNaziv}</strong>. Nakon odobrenja
            možeš dodavati proizvode i primati narudžbe.
          </p>
        </section>
      </main>
    );
  }

  // Zajednička svojstva svakog polja
  const polje = (naziv: Polje) => ({
    id: naziv,
    name: naziv,
    value: podaci[naziv],
    onChange: promijeni,
    "aria-invalid": Boolean(greske[naziv]),
    "aria-describedby": greske[naziv] ? `${naziv}-greska` : undefined,
  });

  const greska = (naziv: Polje) =>
    greske[naziv] && (
      <p id={`${naziv}-greska`} className={styles.greska}>
        {greske[naziv]}
      </p>
    );

  return (
    <main className={styles.stranica}>
      <aside className={styles.panel}>
        <p className={styles.slogan}>Postavi svoj štand na Harvestu</p>
        <p className={styles.podslogan}>Upiši naziv gospodarstva i pojavit će se na natpisu.</p>
        <Stand naziv={podaci.naziv} />
      </aside>

      <form className={styles.sadrzaj} onSubmit={posalji} noValidate>
        <h1>Registracija OPG-a</h1>
        <p className={styles.uvod}>Zahtjev pregledava administrator prije odobrenja.</p>

        <h2>Podaci o vlasniku</h2>
        <div className={styles.mreza}>
          <div className={styles.polje}>
            <label htmlFor="ime">Ime *</label>
            <input {...polje("ime")} autoComplete="given-name" />
            {greska("ime")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="prezime">Prezime *</label>
            <input {...polje("prezime")} autoComplete="family-name" />
            {greska("prezime")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="email">E-mail *</label>
            <input {...polje("email")} type="email" autoComplete="email" />
            {greska("email")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="lozinka">Lozinka *</label>
            <input {...polje("lozinka")} type="password" autoComplete="new-password" placeholder="Najmanje 8 znakova" />
            {greska("lozinka")}
          </div>
        </div>

        <h2>Podaci o gospodarstvu</h2>
        <div className={styles.mreza}>
          <div className={styles.polje}>
            <label htmlFor="naziv">Naziv OPG-a *</label>
            <input {...polje("naziv")} autoComplete="organization" />
            {greska("naziv")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="oib">OIB *</label>
            <input {...polje("oib")} inputMode="numeric" maxLength={11} placeholder="11 znamenki" />
            {greska("oib")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="adresa">Adresa *</label>
            <input {...polje("adresa")} autoComplete="street-address" placeholder="Ulica i broj, mjesto" />
            {greska("adresa")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="kontakt">Kontakt telefon *</label>
            <input {...polje("kontakt")} type="tel" autoComplete="tel" />
            {greska("kontakt")}
          </div>
        </div>

        <div className={`${styles.polje} ${styles.opis}`}>
          <label htmlFor="opis">Opis gospodarstva (neobavezno)</label>
          <textarea {...polje("opis")} rows={4} placeholder="Što uzgajate i nudite?" />
          {greska("opis")}
        </div>

        {opcaGreska && (
          <p className={styles.opcaGreska} role="alert">
            {opcaGreska}
          </p>
        )}

        <button type="submit" className={styles.gumb} disabled={salje}>
          {salje ? "Slanje..." : "Pošalji zahtjev"}
        </button>
      </form>
    </main>
  );
}
