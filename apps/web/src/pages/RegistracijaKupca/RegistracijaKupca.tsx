import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { registrirajKupca } from "./registracijaKupcaApi";
import styles from "../ZahtjevOpg/ZahtjevOpg.module.css";
import boje from "./RegistracijaKupca.module.css";

interface Forma {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  potvrda: string;
}
type Polje = keyof Forma;
type Greske = Partial<Record<Polje, string>>;

const PRAZNA_FORMA: Forma = { firstName: "", lastName: "", email: "", password: "", potvrda: "" };

// Ista pravila kao na backendu (register.dto.ts)
function provjeri(f: Forma): Greske {
  const g: Greske = {};
  if (!f.firstName) g.firstName = "Unesi ime.";
  else if (f.firstName.length > 50) g.firstName = "Ime može imati najviše 50 znakova.";
  if (!f.lastName) g.lastName = "Unesi prezime.";
  else if (f.lastName.length > 50) g.lastName = "Prezime može imati najviše 50 znakova.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) g.email = "Unesi ispravnu e-mail adresu.";
  if (f.password.length < 8) g.password = "Lozinka mora imati najmanje 8 znakova.";
  else if (!/[A-Za-z]/.test(f.password) || !/\d/.test(f.password))
    g.password = "Lozinka mora sadržavati barem jedno slovo i jedan broj.";
  if (f.potvrda !== f.password) g.potvrda = "Lozinke se ne podudaraju.";
  return g;
}

export default function RegistracijaKupca() {
  const [forma, setForma] = useState<Forma>(PRAZNA_FORMA);
  const [greske, setGreske] = useState<Greske>({});
  const [opcaGreska, setOpcaGreska] = useState("");
  const [salje, setSalje] = useState(false);
  const [uspjeh, setUspjeh] = useState(false);

  function promijeni(e: ChangeEvent<HTMLInputElement>) {
    const polje = e.target.name as Polje;
    const vrijednost = e.target.value;
    setForma((stara) => ({ ...stara, [polje]: vrijednost }));
    setGreske((stare) => ({ ...stare, [polje]: undefined }));
  }

  async function posalji(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (salje) return;
    setOpcaGreska("");

    const cista = {
      ...forma,
      firstName: forma.firstName.trim(),
      lastName: forma.lastName.trim(),
      email: forma.email.trim(),
    };
    const nove = provjeri(cista);
    setGreske(nove);
    const prvo = Object.keys(nove)[0];
    if (prvo) {
      document.getElementById(prvo)?.focus();
      return;
    }

    setSalje(true);
    try {
      const { potvrda: _, ...podaci } = cista; // potvrda lozinke se ne šalje backendu
      const rezultat = await registrirajKupca(podaci);
      if (rezultat.ok) {
        setUspjeh(true);
      } else {
        if (rezultat.emailGreska) setGreske({ email: rezultat.emailGreska });
        setOpcaGreska(rezultat.poruka);
      }
    } catch {
      setOpcaGreska("Slanje nije uspjelo. Provjeri internetsku vezu i pokušaj ponovno.");
    } finally {
      setSalje(false);
    }
  }

  const panel = (
    <aside className={`${styles.panel} ${boje.panel}`}>
      <p className={styles.slogan}>Domaće, direktno s OPG-a</p>
      <p className={styles.podslogan}>Izradi svoj račun i prati narudžbe na jednom mjestu.</p>
    </aside>
  );

  if (uspjeh) {
    return (
      <main className={`${styles.stranica} ${boje.stranica}`}>
        {panel}
         <section className={`${styles.sadrzaj} ${styles.potvrda} ${boje.sadrzaj}`} role="status">
          <h1>Račun je napravljen</h1>
          <p>Sada se možeš prijaviti s e-mail adresom <strong>{forma.email.trim()}</strong>.</p>
          {/* Stranicu /prijava dodaje SCRUM-48 */}
           <a href="/prijava" className={`${styles.gumb} ${boje.gumbPoveznica}`}>Prijavi se</a>
        </section>
      </main>
    );
  }

  const polje = (naziv: Polje) => ({
    id: naziv,
    name: naziv,
    value: forma[naziv],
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
    <main className={`${styles.stranica} ${boje.stranica}`}>
      {panel}
      <form className={`${styles.sadrzaj} ${boje.sadrzaj}`} onSubmit={posalji} noValidate>
        <h1>Registracija kupca</h1>
        <p className={styles.uvod}>Sva polja su obavezna.</p>

        <div className={styles.mreza} style={{ marginTop: 28 }}>
          <div className={styles.polje}>
            <label htmlFor="firstName">Ime</label>
            <input {...polje("firstName")} autoComplete="given-name" />
            {greska("firstName")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="lastName">Prezime</label>
            <input {...polje("lastName")} autoComplete="family-name" />
            {greska("lastName")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="email">E-mail</label>
            <input {...polje("email")} type="email" autoComplete="email" />
            {greska("email")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="password">Lozinka</label>
            <input {...polje("password")} type="password" autoComplete="new-password" placeholder="Najmanje 8 znakova, slovo i broj" />
            {greska("password")}
          </div>
          <div className={styles.polje}>
            <label htmlFor="potvrda">Ponovi lozinku</label>
            <input {...polje("potvrda")} type="password" autoComplete="new-password" />
            {greska("potvrda")}
          </div>
        </div>

        {opcaGreska && (
          <p className={styles.opcaGreska} role="alert">
            {opcaGreska}
          </p>
        )}

        <button type="submit" className={styles.gumb} disabled={salje}>
          {salje ? "Slanje..." : "Registriraj se"}
        </button>
      </form>
    </main>
  );
}