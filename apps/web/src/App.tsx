import Katalog from "./pages/Katalog/Katalog";
import Prijava from "./pages/Prijava/Prijava";
import Profil from "./pages/Profil/Profil";
import RegistracijaKupca from "./pages/RegistracijaKupca/RegistracijaKupca";
import ZahtjevOpg from "./pages/ZahtjevOpg/ZahtjevOpg";

export default function App() {
  // Privremeno, dok tim ne doda React Router
  switch (window.location.pathname) {
    case "/registracija-opg":
      return <ZahtjevOpg />;

    case "/registracija":
      return <RegistracijaKupca />;

    case "/prijava":
      return <Prijava />;

    case "/profil":
      return <Profil />;

    default:
      return <Katalog />;
  }
}