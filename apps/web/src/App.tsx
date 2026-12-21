import KorisnikIzbornik from "./components/KorisnikIzbornik";
import Prijava from "./pages/Prijava/Prijava";
import Profil from "./pages/Profil/Profil";
import ZahtjevOpg from "./pages/ZahtjevOpg/ZahtjevOpg";

export default function App() {
  // Privremeno, dok tim ne doda React Router
  if (window.location.pathname === "/registracija-opg") {
    return <ZahtjevOpg />;
  }
  if (window.location.pathname === "/prijava") {
    return <Prijava />;
  }
  if (window.location.pathname === "/profil") {
    return <Profil />;
  }

  return (
    <div className="page">
      <header className="topbar">
        <a className="logo" href="/">
            <img src="/logo.png" alt="" className="logo-ikona" />
            Harvest
          </a>
        <KorisnikIzbornik />
      </header>
      <main className="content">
        <h1>Harvest</h1>
        <p>Domaće s obiteljskih gospodarstava.</p>
        <a href="/registracija-opg">Registriraj svoj OPG</a>
      </main>
    </div>
  );
}