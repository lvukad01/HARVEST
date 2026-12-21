import { fetchSPrijavom, obrisiPrijavu } from "../../sesija";
import type { Korisnik } from "../../sesija";

export type Rezultat<T> = { ok: true; podaci: T } | { ok: false; poruka: string };

const JSON_ZAGLAVLJE = { "Content-Type": "application/json" };

// Zajednički dio za sve zahtjeve na /api/profile
async function posalji<T>(adresa: string, opcije: RequestInit = {}): Promise<Rezultat<T>> {
  const odgovor = await fetchSPrijavom(adresa, opcije);
  const tijelo = await odgovor.json().catch(() => null);
  if (odgovor.ok) return { ok: true, podaci: tijelo as T };

  if (odgovor.status === 401) {
    // Prijava je istekla ili token nije valjan
    obrisiPrijavu();
    window.location.href = "/prijava";
    return { ok: false, poruka: "Prijava je istekla. Prijavi se ponovno." };
  }

  // NestJS vraća greške kao { statusCode, message, error }; message može biti tekst ili niz
  const poruke: string[] = Array.isArray(tijelo?.message)
    ? tijelo.message
    : tijelo?.message
      ? [tijelo.message]
      : [];
  return { ok: false, poruka: poruke.join(" ") || "Nešto nije uspjelo. Pokušaj ponovno." };
}

export function dohvatiProfil() {
  return posalji<Korisnik>("/api/profile");
}

export function spremiPodatke(firstName: string, lastName: string) {
  return posalji<Korisnik>("/api/profile", {
    method: "PATCH",
    headers: JSON_ZAGLAVLJE,
    body: JSON.stringify({ firstName, lastName }),
  });
}

export function promijeniLozinku(currentPassword: string, newPassword: string) {
  return posalji<{ message: string }>("/api/profile/password", {
    method: "PATCH",
    headers: JSON_ZAGLAVLJE,
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}
