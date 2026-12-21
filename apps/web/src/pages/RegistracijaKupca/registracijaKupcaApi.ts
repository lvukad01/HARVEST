export interface RegistracijaPodaci {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export type Rezultat =
  | { ok: true }
  | { ok: false; emailGreska: string; poruka: string };

export async function registrirajKupca(podaci: RegistracijaPodaci): Promise<Rezultat> {
  const odgovor = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(podaci),
  });
  if (odgovor.ok) return { ok: true };

  // NestJS vraća greške kao { statusCode, message, error }; message može biti tekst ili niz
  const tijelo = await odgovor.json().catch(() => null);
  const poruke: string[] = Array.isArray(tijelo?.message)
    ? tijelo.message
    : tijelo?.message
      ? [tijelo.message]
      : [];

  if (odgovor.status === 409) {
    return { ok: false, emailGreska: "Račun s ovom e-mail adresom već postoji.", poruka: "" };
  }
  return {
    ok: false,
    emailGreska: "",
    poruka: poruke.join(" ") || "Registracija nije uspjela. Pokušaj ponovno.",
  };
}