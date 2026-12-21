// Spremanje prijave u pregledniku (token i podaci o korisniku)
export interface Korisnik {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: "CUSTOMER" | "OPG" | "ADMIN";
}

const KLJUC_TOKEN = "harvest-token";
const KLJUC_KORISNIK = "harvest-korisnik";

export function spremiPrijavu(token: string, korisnik: Korisnik) {
  localStorage.setItem(KLJUC_TOKEN, token);
  localStorage.setItem(KLJUC_KORISNIK, JSON.stringify(korisnik));
}

export function dohvatiToken(): string | null {
  return localStorage.getItem(KLJUC_TOKEN);
}

export function dohvatiKorisnika(): Korisnik | null {
  const tekst = localStorage.getItem(KLJUC_KORISNIK);
  if (!tekst) return null;
  try {
    return JSON.parse(tekst) as Korisnik;
  } catch {
    return null;
  }
}

export function obrisiPrijavu() {
  localStorage.removeItem(KLJUC_TOKEN);
  localStorage.removeItem(KLJUC_KORISNIK);
}

// fetch koji uz zahtjev automatski šalje token
export function fetchSPrijavom(adresa: string, opcije: RequestInit = {}) {
  const token = dohvatiToken();
  const headers = new Headers(opcije.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(adresa, { ...opcije, headers });
}

// Provjerava je li spremljena prijava još valjana (token istječe nakon 1 sata)
export async function provjeriPrijavu(): Promise<Korisnik | null> {
  if (!dohvatiToken()) return null;
  try {
    const odgovor = await fetchSPrijavom("/api/auth/me");
    if (odgovor.status === 401) {
      obrisiPrijavu();
      return null;
    }
    if (!odgovor.ok) return dohvatiKorisnika();
    const korisnik = (await odgovor.json()) as Korisnik;
    localStorage.setItem(KLJUC_KORISNIK, JSON.stringify(korisnik));
    return korisnik;
  } catch {
    return dohvatiKorisnika();
  }
}

export async function odjava() {
  try {
    await fetchSPrijavom("/api/auth/logout", { method: "POST" });
  } catch {
    // I bez odgovora poslužitelja odjavljujemo korisnika u pregledniku
  }
  obrisiPrijavu();
  window.location.href = "/";
}

// Naziv događaja kojim javljamo Navbaru da su se podaci o korisniku promijenili
export const KORISNIK_PROMIJENJEN = "harvest-korisnik-promijenjen";

// Nakon promjene imena/prezimena na profilu
export function azurirajKorisnika(korisnik: Korisnik) {
  localStorage.setItem(KLJUC_KORISNIK, JSON.stringify(korisnik));
  window.dispatchEvent(new Event(KORISNIK_PROMIJENJEN));
}
