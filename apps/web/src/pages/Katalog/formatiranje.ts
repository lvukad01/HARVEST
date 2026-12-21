export const formatCijene = new Intl.NumberFormat("hr-HR", { style: "currency", currency: "EUR" });
export const formatKolicine = new Intl.NumberFormat("hr-HR");

export function brojProizvoda(broj: number): string {
  const jednina = broj % 10 === 1 && broj % 100 !== 11;
  return `${broj} ${jednina ? "proizvod" : "proizvoda"}`;
}

// Mala slova bez kvačica, da "rajcice" pronađe "Rajčice"
export function zaUsporedbu(tekst: string): string {
  return tekst
    .trim()
    .toLocaleLowerCase("hr")
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
