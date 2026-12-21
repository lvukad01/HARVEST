import Navbar from "./components/Navbar";
import Katalog from "./pages/Katalog/Katalog";
import Prijava from "./pages/Prijava/Prijava";
import Profil from "./pages/Profil/Profil";
import ZahtjevOpg from "./pages/ZahtjevOpg/ZahtjevOpg";

export default function App() {
  // Privremeno, dok tim ne doda React Router
  switch (window.location.pathname) {
    case "/registracija-opg":
      return <ZahtjevOpg />;

    case "/prijava":
      return <Prijava />;

    case "/profil":
      return <Profil />;

    case "/registracija":
      return (
        <>
          <Navbar />
          <p style={{ padding: 24, textAlign: "center" }}>Ova stranica je u izradi.</p>
        </>
      );

    default:
      return <Katalog />;
  }
}
