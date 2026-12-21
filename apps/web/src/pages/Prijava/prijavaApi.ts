import type { Korisnik } from "../../sesija";

export type Rezultat =
  | { ok: true; token: string; korisnik: Korisnik }
  | { ok: false; poruka: string };

export async function prijavi(email: string, password: string): Promise<Rezultat> {
  const odgovor = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const tijelo = await odgovor.json().catch(() => null);

  if (odgovor.ok && tijelo?.accessToken) {
    return { ok: true, token: tijelo.accessToken, korisnik: tijelo.user };
  }
  if (odgovor.status === 401) {
    return { ok: false, poruka: "E-mail ili lozinka nisu ispravni." };
  }
  const poruke: string[] = Array.isArray(tijelo?.message)
    ? tijelo.message
    : tijelo?.message
      ? [tijelo.message]
      : [];
  return { ok: false, poruka: poruke.join(" ") || "Prijava nije uspjela. Pokušaj ponovno." };
}
