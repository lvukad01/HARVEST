import { useEffect, useRef } from "react";
import Fotografija from "./Fotografija";
import { formatCijene, formatKolicine } from "./formatiranje";
import type { Proizvod } from "./katalogApi";
import styles from "./Katalog.module.css";

interface DetaljiProizvodaProps {
  proizvod: Proizvod;
  onZatvori: () => void;
}

export default function DetaljiProizvoda({ proizvod, onZatvori }: DetaljiProizvodaProps) {
  const prozor = useRef<HTMLDialogElement>(null);
  const { opg } = proizvod;
  const rasprodano = proizvod.raspolozivaKolicina <= 0;

  useEffect(() => {
    const element = prozor.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={prozor}
      className={styles.detalji}
      aria-labelledby="detalji-naslov"
      onCancel={(e) => {
        e.preventDefault();
        onZatvori();
      }}
      onClick={(e) => {
        // Klik na zatamnjenu pozadinu zatvara prozor
        if (e.target === e.currentTarget) onZatvori();
      }}
    >
      <div className={styles.detaljiSadrzaj}>
        <Fotografija adresa={proizvod.fotografija} naziv={proizvod.naziv} />
        <div className={styles.detaljiPodaci}>
          <h2 id="detalji-naslov">{proizvod.naziv}</h2>
          <p>{proizvod.opis}</p>

          <dl>
            <dt>Cijena</dt>
            <dd>
              <strong>{formatCijene.format(proizvod.cijena)}</strong> / {proizvod.mjernaJedinica}
            </dd>
            <dt>Dostupna količina</dt>
            <dd>
              {rasprodano
                ? "Rasprodano"
                : `${formatKolicine.format(proizvod.raspolozivaKolicina)} ${proizvod.mjernaJedinica}`}
            </dd>
            <dt>Kategorija</dt>
            <dd>{proizvod.kategorija}</dd>
          </dl>

          <h3>Proizvođač</h3>
          <p>{opg.opis}</p>
          <dl>
            <dt>Naziv</dt>
            <dd>{opg.naziv}</dd>
            <dt>Lokacija</dt>
            <dd>{opg.mjesto}</dd>
            <dt>Kontakt</dt>
            <dd>{opg.kontakt}</dd>
          </dl>

          <button type="button" className={styles.gumbZatvori} onClick={onZatvori}>
            Zatvori
          </button>
        </div>
      </div>
    </dialog>
  );
}
