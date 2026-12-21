import { useEffect, useRef, useState } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import DetaljiProizvoda from "./DetaljiProizvoda";
import Fotografija from "./Fotografija";
import { brojProizvoda, formatCijene, formatKolicine, zaUsporedbu } from "./formatiranje";
import { dohvatiProizvode } from "./katalogApi";
import type { Proizvod } from "./katalogApi";
import styles from "./Katalog.module.css";

function Tenda() {
  return (
    <svg className={styles.tenda} width="100%" height="20" aria-hidden="true">
      <defs>
        <pattern id="tenda-pruge" width="40" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 0H20V10a10 10 0 0 1-20 0Z" fill="#fdaaaa" />
          <path d="M20 0H40V10a10 10 0 0 1-20 0Z" fill="#ffd5d5" />
        </pattern>
      </defs>
      <rect width="100%" height="20" fill="url(#tenda-pruge)" />
    </svg>
  );
}

interface KarticaProps {
  proizvod: Proizvod;
  onDetalji: () => void;
}

function Kartica({ proizvod, onDetalji }: KarticaProps) {
  const rasprodano = proizvod.raspolozivaKolicina <= 0;

  return (
    <li className={rasprodano ? `${styles.kartica} ${styles.rasprodano}` : styles.kartica}>
      <Fotografija adresa={proizvod.fotografija} naziv={proizvod.naziv} />
      <div className={styles.podaci}>
        <p className={styles.kategorija}>{proizvod.kategorija}</p>
        <h3>{proizvod.naziv}</h3>
        <p className={styles.opis}>{proizvod.opis}</p>
        <p className={styles.opg}>
          {proizvod.opg.naziv}, {proizvod.opg.mjesto}
        </p>
        <div className={styles.dno}>
          <p className={styles.cijena}>
            <strong>{formatCijene.format(proizvod.cijena)}</strong> / {proizvod.mjernaJedinica}
          </p>
          {rasprodano ? (
            <p className={styles.oznaka}>Rasprodano</p>
          ) : (
            <p className={styles.kolicina}>
              Dostupno: {formatKolicine.format(proizvod.raspolozivaKolicina)} {proizvod.mjernaJedinica}
            </p>
          )}
        </div>
        <button
          type="button"
          className={styles.gumbDetalji}
          onClick={onDetalji}
          aria-label={`Prikaži detalje: ${proizvod.naziv}`}
        >
          Prikaži detalje
        </button>
      </div>
    </li>
  );
}

function jedinstveni(vrijednosti: string[]): string[] {
  return [...new Set(vrijednosti)].sort((a, b) => a.localeCompare(b, "hr"));
}

export default function Katalog() {
  const [proizvodi, setProizvodi] = useState<Proizvod[] | null>(null);
  const [greska, setGreska] = useState(false);
  const [pokusaj, setPokusaj] = useState(0);

  const [pojam, setPojam] = useState("");
  const [kategorija, setKategorija] = useState("");
  const [mjesto, setMjesto] = useState("");
  const popis = useRef<HTMLDivElement>(null);
  const [odabrani, setOdabrani] = useState<Proizvod | null>(null);

  useEffect(() => {
    let aktivno = true;
    dohvatiProizvode()
      .then((popis) => {
        if (aktivno) setProizvodi(popis);
      })
      .catch(() => {
        if (aktivno) setGreska(true);
      });
    return () => {
      aktivno = false;
    };
  }, [pokusaj]);

  // Nakon promjene filtra popis se vraća na početak
  useEffect(() => {
    if (popis.current) popis.current.scrollTop = 0;
  }, [pojam, kategorija, mjesto]);

  function pokusajPonovno() {
    setGreska(false);
    setPokusaj((broj) => broj + 1);
  }

  function ponistiFiltre() {
    setPojam("");
    setKategorija("");
    setMjesto("");
  }

  const svi = proizvodi ?? [];
  const trazeno = zaUsporedbu(pojam);
  const prikazani = svi.filter(
    (proizvod) =>
      zaUsporedbu(proizvod.naziv).includes(trazeno) &&
      (kategorija === "" || proizvod.kategorija === kategorija) &&
      (mjesto === "" || proizvod.opg.mjesto === mjesto)
  );
  const imaFiltara = trazeno !== "" || kategorija !== "" || mjesto !== "";

  return (
    <div className={styles.stranica}>
      <Navbar />
      <Tenda />

      <section className={styles.uvod}>
        <h1>Domaće s obiteljskih gospodarstava</h1>
        <p>
          Svježi proizvodi lokalnih proizvođača na jednom mjestu. Prodaješ svoje proizvode?{" "}
          <a href="/registracija-opg">Registriraj svoj OPG</a>
        </p>

        <form className={styles.filtri} role="search" onSubmit={(e) => e.preventDefault()}>
          <div className={styles.pretraga}>
            <label htmlFor="pojam">Naziv proizvoda</label>
            <input
              id="pojam"
              type="search"
              placeholder="Npr. rajčice"
              value={pojam}
              onChange={(e) => setPojam(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="kategorija">Kategorija</label>
            <select id="kategorija" value={kategorija} onChange={(e) => setKategorija(e.target.value)}>
              <option value="">Sve kategorije</option>
              {jedinstveni(svi.map((proizvod) => proizvod.kategorija)).map((naziv) => (
                <option key={naziv}>{naziv}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="mjesto">Lokacija OPG-a</label>
            <select id="mjesto" value={mjesto} onChange={(e) => setMjesto(e.target.value)}>
              <option value="">Sve lokacije</option>
              {jedinstveni(svi.map((proizvod) => proizvod.opg.mjesto)).map((naziv) => (
                <option key={naziv}>{naziv}</option>
              ))}
            </select>
          </div>
          <button type="button" className={styles.gumbPonisti} onClick={ponistiFiltre}>
            Poništi filtre
          </button>
        </form>
      </section>

      <main className={styles.sadrzaj}>
        {greska ? (
          <div className={styles.poruka} role="alert">
            <p>Proizvode nije moguće učitati. Provjeri internetsku vezu i pokušaj ponovno.</p>
            <button type="button" onClick={pokusajPonovno}>
              Pokušaj ponovno
            </button>
          </div>
        ) : proizvodi === null ? (
          <p className={styles.poruka} role="status">
            Učitavanje proizvoda...
          </p>
        ) : proizvodi.length === 0 ? (
          <p className={styles.poruka}>Trenutačno nema proizvoda u ponudi.</p>
        ) : (
          <>
            <div className={styles.naslov}>
              <h2>Katalog proizvoda</h2>
              <p role="status">
                {imaFiltara ? `Pronađeno: ${brojProizvoda(prikazani.length)}` : `${brojProizvoda(svi.length)} u ponudi`}
              </p>
            </div>

            {prikazani.length === 0 ? (
              <p className={styles.poruka}>
                Nema proizvoda za odabrane uvjete. Promijeni naziv ili poništi filtre.
              </p>
            ) : (
              <div ref={popis} className={styles.popis} tabIndex={0} role="region" aria-label="Popis proizvoda">
                <ul className={styles.mreza}>
                  {prikazani.map((proizvod) => (
                    <Kartica key={proizvod.id} proizvod={proizvod} onDetalji={() => setOdabrani(proizvod)} />
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />

      {odabrani && <DetaljiProizvoda proizvod={odabrani} onZatvori={() => setOdabrani(null)} />}
    </div>
  );
}
