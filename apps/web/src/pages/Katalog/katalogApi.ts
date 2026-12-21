import { PROBNI_PROIZVODI } from "./probniProizvodi";

export interface Proizvod {
  id: number;
  naziv: string;
  opis: string;
  kategorija: string;
  fotografija: string | null;
  cijena: number;
  mjernaJedinica: string;
  raspolozivaKolicina: number;
  opg: {
    id: number;
    naziv: string;
    mjesto: string;
    opis: string;
    kontakt: string;
  };
}

// TODO (SCRUM-46): kad backend bude gotov, stavi false i upiši pravu adresu.
// Dok je true, prikazuju se izmišljeni proizvodi iz datoteke probniProizvodi.ts.
const PROBNI_PODACI: boolean = true;
const ADRESA = "/api/proizvodi";

export async function dohvatiProizvode(): Promise<Proizvod[]> {
  if (PROBNI_PODACI) {
    await new Promise((gotovo) => setTimeout(gotovo, 500));
    return PROBNI_PROIZVODI;
  }

  const odgovor = await fetch(ADRESA);
  if (!odgovor.ok) throw new Error(`Katalog nije dohvaćen (${odgovor.status}).`);
  return (await odgovor.json()) as Proizvod[];
}
