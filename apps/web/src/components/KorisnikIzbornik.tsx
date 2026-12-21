import { useEffect, useState } from "react";
import { dohvatiKorisnika, odjava, provjeriPrijavu } from "../sesija";
import type { Korisnik } from "../sesija";

// Gore desno: "Prijava / Registracija" ili ime korisnika (vodi na profil) i gumb "Odjava"
export default function KorisnikIzbornik() {
  const [korisnik, setKorisnik] = useState<Korisnik | null>(dohvatiKorisnika);

  useEffect(() => {
    provjeriPrijavu().then(setKorisnik);
  }, []);

  if (!korisnik) {
    return (
      <nav className="korisnik" aria-label="Korisnički račun">
        <a href="/prijava">Prijava</a>
        <a href="/registracija">Registracija</a>
      </nav>
    );
  }

  return (
    <div className="korisnik">
      <a href="/profil" title="Moj profil">
        <span className="korisnik-ime">
          {korisnik.firstName} {korisnik.lastName}
        </span>
        <span className="korisnik-kratko">Profil</span>
      </a>
      <button type="button" onClick={odjava}>
        Odjava
      </button>
    </div>
  );
}
