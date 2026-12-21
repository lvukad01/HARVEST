import RegistracijaKupca from "./pages/RegistracijaKupca/RegistracijaKupca";
import ZahtjevOpg from "./pages/ZahtjevOpg/ZahtjevOpg";

export default function App() {
  // Privremeno, dok tim ne doda React Router
  if (window.location.pathname === "/registracija-opg") {
    return <ZahtjevOpg />;
  }
  if (window.location.pathname === "/registracija") {
    return <RegistracijaKupca />;
  }

  return (
    <div className="page">
      <header className="topbar">
        <span className="logo">🌾 Harvest</span>
      </header>
      <main className="content">
        <h1>Harvest</h1>
        <p>Domaće s obiteljskih gospodarstava.</p>
        <a href="/registracija-opg">Registriraj svoj OPG</a>
      </main>
    </div>
  );
}