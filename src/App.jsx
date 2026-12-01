import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import DataJournalism from "./pages/DataJournalism";
import Ricerca from "./pages/Ricerca";
import ConsulenzaInterzero from "./pages/ConsulenzaInterzero";
import ConsulenzaCoopservice from "./pages/ConsulenzaCoopservice";
import ConsulenzaBandaUltraLarga from "./pages/ConsulenzaBandaUltraLarga";
import ConsulenzaSuperspreader from "./pages/ConsulenzaSuperspreader";
import ConsulenzaCarceri from "./pages/ConsulenzaCarceri";
// le pagine Consulenza, ConsulenzaPowerBI, ConsulenzaControlloGestione, ConsulenzaPmi e ConsulenzaStatistica
// restano in src/pages ma sono fuori dal sito dal 2026-12-01: per rimetterle basta riaggiungere import e rotte
import About from "./pages/About";
import Contatti from "./pages/Contatti";
import "./styles/global.css";
import CursorFollower from "./components/CursorFollower";

function App() {
  return (
    <div className="app">
      <CursorFollower />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ricerca" element={<Ricerca />} />
        {/* vecchio indirizzo della pagina ricerca */}
        <Route path="/universita" element={<Navigate to="/ricerca" replace />} />
        <Route path="/ricerca/superspreader" element={<ConsulenzaSuperspreader />} />
        <Route path="/ricerca/banda-ultra-larga" element={<ConsulenzaBandaUltraLarga />} />
        <Route path="/data-journalism" element={<DataJournalism />} />
        <Route path="/data-journalism/carceri" element={<ConsulenzaCarceri />} />
        <Route path="/data-journalism/interzero" element={<ConsulenzaInterzero />} />
        <Route path="/data-journalism/coopservice" element={<ConsulenzaCoopservice />} />
        {/* vecchi indirizzi della sezione consulenza, tolta il 2026-12-01 */}
        <Route path="/consulenza/superspreader" element={<Navigate to="/ricerca/superspreader" replace />} />
        <Route path="/consulenza/banda-ultra-larga" element={<Navigate to="/ricerca/banda-ultra-larga" replace />} />
        <Route path="/consulenza/carceri" element={<Navigate to="/data-journalism/carceri" replace />} />
        <Route path="/consulenza/interzero" element={<Navigate to="/data-journalism/interzero" replace />} />
        <Route path="/consulenza/coopservice" element={<Navigate to="/data-journalism/coopservice" replace />} />
        <Route path="/consulenza/*" element={<Navigate to="/ricerca" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/contatti" element={<Contatti />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
