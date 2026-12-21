import { useState } from "react";
import styles from "./Katalog.module.css";

export default function Fotografija({ adresa, naziv }: { adresa: string | null; naziv: string }) {
  const [neispravna, setNeispravna] = useState(false);

  if (!adresa || neispravna) {
    return <div className={styles.bezSlike}>Nema fotografije</div>;
  }
  return (
    <img
      className={styles.slika}
      src={adresa}
      alt={naziv}
      loading="lazy"
      onError={() => setNeispravna(true)}
    />
  );
}
