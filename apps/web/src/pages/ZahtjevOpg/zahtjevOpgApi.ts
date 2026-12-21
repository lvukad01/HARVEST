export interface ZahtjevOpgPodaci {
  ime: string;
  prezime: string;
  email: string;
  lozinka: string;
  naziv: string;
  oib: string;
  adresa: string;
  kontakt: string;
  opis: string;
}

export type Polje = keyof ZahtjevOpgPodaci;
export type GreskePolja = Partial<Record<Polje, string>>;

export type Rezultat =
  | { ok: true }
  | { ok: false; greske: GreskePolja; poruka: string };

// TODO (SCRUM-52): kad backend bude gotov, stavi false i upiši pravu adresu.
// Dok je true, podaci se NE šalju nikamo, samo se glumi uspješno slanje.
const PROBNO_SLANJE: boolean = true;
const ADRESA = "/api/opg/zahtjevi";

export async function posaljiZahtjev(podaci: ZahtjevOpgPodaci): Promise<Rezultat> {
  if (PROBNO_SLANJE) {
    await new Promise((gotovo) => setTimeout(gotovo, 600));
    // Za isprobavanje greške: ovaj e-mail glumi već postojeći račun.
    if (podaci.email === "zauzeto@primjer.hr") {
      return { ok: false, greske: { email: "Račun s ovom e-mail adresom već postoji." }, poruka: "" };
    }
    return { ok: true };
  }

  const odgovor = await fetch(ADRESA, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(podaci),
  });
  if (odgovor.ok) return { ok: true };

  // Pretpostavljeni oblik greške: { "greske": { "email": "..." }, "poruka": "..." }
  const tijelo = await odgovor.json().catch(() => null);
  const greske: GreskePolja = tijelo?.greske ?? {};
  const imaGresaka = Object.keys(greske).length > 0;
  return {
    ok: false,
    greske,
    poruka: tijelo?.poruka ?? (imaGresaka ? "" : "Zahtjev nije poslan. Pokušaj ponovno."),
  };
}
