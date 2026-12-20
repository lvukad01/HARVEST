import type { ReactNode } from "react";
import styles from "./ZahtjevOpg.module.css";

interface Polozaj {
  x: number;
  y: number;
}

interface StandProps {
  naziv: string;
  naCekanju?: boolean;
}

const PRUGE = [0, 1, 2, 3, 4, 5, 6, 7];

function Sanduk({ x, children }: { x: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {children}
      <rect x="0" y="300" width="116" height="50" rx="4" fill="#ffd5d5" />
      <path d="M0 317h116M0 333h116" stroke="#fdaaaa" strokeWidth="4" />
      <path d="M12 300v50M104 300v50" stroke="#fdaaaa" strokeWidth="8" />
    </g>
  );
}

function Rotkvica({ x, y }: Polozaj) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-12C-16-22-16-38-8-46C0-38 2-26 0-12ZM0-12C2-26 8-38 18-40C20-28 12-18 0-12Z" fill="#59ac77" />
      <circle r="17" fill="#ec7580" />
      <path d="M-9-6a11 11 0 0 1 7-6" stroke="#ffd5d5" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Kupus({ x, y, r }: Polozaj & { r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#59ac77" />
      <path
        d={`M0 ${r}V${-r * 0.6}M0 ${r * 0.3}L${-r * 0.6} ${-r * 0.3}M0 ${r * 0.3}L${r * 0.6} ${-r * 0.3}`}
        stroke="#c9e8d3"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function Jabuka({ x, y }: Polozaj) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-14q0-9 5-13" stroke="#24472b" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M3-20q9-9 17-3q-8 8-17 3Z" fill="#59ac77" />
      <path d="M0-13C9-20 21-13 19 1C17 13 8 19 0 15C-8 19-17 13-19 1C-21-13-9-20 0-13Z" fill="#fdaaaa" stroke="#ec7580" strokeWidth="2" />
    </g>
  );
}

// Ilustracija štanda. Na natpisu se prikazuje naziv koji korisnik upisuje.
export default function Stand({ naziv, naCekanju = false }: StandProps) {
  const puni = naziv.trim() || "Naziv tvog OPG-a";
  const natpis = puni.length > 30 ? `${puni.slice(0, 29)}…` : puni;
  const velicina = Math.min(27, 440 / natpis.length);

  return (
    <svg className={styles.stand} viewBox="0 0 480 430" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M62 110V420M418 110V420" stroke="#ffd5d5" strokeWidth="12" />

      {/* Natpis */}
      <g key={naziv.trim() ? "upisan" : "prazan"} className={styles.natpis}>
        <path d="M130 130V176M350 130V176" stroke="#fff" strokeWidth="3" />
        <rect x="92" y="174" width="296" height="58" rx="8" fill="#fff" />
        <text
          x="240"
          y="204"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={velicina}
          fontWeight="700"
          fill={naziv.trim() ? "#3a6f43" : "#5f7a65"}
        >
          {natpis}
        </text>
      </g>

      {/* Tenda */}
      {PRUGE.map((i) => (
        <path
          key={i}
          d={`M${72 + i * 42} 30H${114 + i * 42}L${90 + i * 50} 112a25 25 0 0 1-50 0Z`}
          fill={i % 2 ? "#fff" : "#fdaaaa"}
        />
      ))}

      {/* Proizvodi */}
      <Sanduk x={50}>
        <Rotkvica x={26} y={293} />
        <Rotkvica x={90} y={293} />
        <Rotkvica x={58} y={287} />
      </Sanduk>
      <Sanduk x={182}>
        <Kupus x={30} y={288} r={25} />
        <Kupus x={86} y={288} r={25} />
        <Kupus x={58} y={280} r={28} />
      </Sanduk>
      <Sanduk x={314}>
        <Jabuka x={40} y={268} />
        <Jabuka x={76} y={268} />
        <Jabuka x={22} y={293} />
        <Jabuka x={58} y={291} />
        <Jabuka x={94} y={293} />
      </Sanduk>

      {/* Pult */}
      <rect x="28" y="350" width="424" height="16" rx="4" fill="#fff" />
      <rect x="44" y="366" width="392" height="58" fill="#59ac77" />
      <path d="M44 385H436M44 404H436" stroke="#3a6f43" strokeWidth="3" />
      <path d="M0 424H480" stroke="#24472b" strokeWidth="6" strokeLinecap="round" />

      {naCekanju && (
        <g className={styles.privjesak}>
          <rect x="170" y="374" width="140" height="40" rx="6" fill="#ffd5d5" />
          <text x="240" y="395" textAnchor="middle" dominantBaseline="central" fontSize="19" fontWeight="700" fill="#1f3324">
            Na čekanju
          </text>
        </g>
      )}
    </svg>
  );
}
