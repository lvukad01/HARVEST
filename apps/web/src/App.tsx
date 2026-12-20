import Navbar from "./components/Navbar";
import Katalog from "./pages/Katalog/Katalog";
import ZahtjevOpg from "./pages/ZahtjevOpg/ZahtjevOpg";

export default function App() {
  // Privremeno, dok tim ne doda React Router
  switch (window.location.pathname) {
    case "/registracija-opg":
      return <ZahtjevOpg />;

    // TODO: zamijeniti pravim stranicama iz SCRUM-48 (prijava) i SCRUM-43 (registracija)
    case "/prijava":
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