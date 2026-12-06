import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import DataJournalism from "./pages/DataJournalism";
import Evidenza from "./pages/Evidenza";
import Ricerca from "./pages/Ricerca";
import ConsulenzaInterzero from "./pages/ConsulenzaInterzero";
import ConsulenzaCoopservice from "./pages/ConsulenzaCoopservice";
import ConsulenzaBandaUltraLarga from "./pages/ConsulenzaBandaUltraLarga";
import ConsulenzaSuperspreader from "./pages/ConsulenzaSuperspreader";
import ConsulenzaCarceri from "./pages/ConsulenzaCarceri";
// le pagine Consulenza, ConsulenzaPowerBI, ConsulenzaControlloGestione, ConsulenzaPmi e ConsulenzaStatistica
// restano in src/pages ma sono fuori dal sito dal 2026-12-01: per rimetterle basta riaggiungere import e rotte.
// dal 2026-12-06 (stile G) non sono linkate da nessuna parte nemmeno carceri, interzero, coopservice,
// superspreader e banda ultra larga: restano raggiungibili solo con l'indirizzo.
// Footer e CursorFollower restano in src/components ma non si usano più (lo stile precedente è nel tag stile-f7-v1)
import About from "./pages/About";
import Contatti from "./pages/Contatti";
import "./styles/global.css";

function App() {
  // a ogni cambio di pagina si riparte dall'alto
  const { pathname } = useLocation();
  // (tra graffe: nei browser recenti scrollTo restituisce una Promise e React andrebbe in errore)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ricerca" element={<Ricerca />} />
          {/* vecchio indirizzo della pagina ricerca */}
          <Route path="/universita" element={<Navigate to="/ricerca" replace />} />
          <Route path="/ricerca/superspreader" element={<ConsulenzaSuperspreader />} />
          <Route path="/ricerca/banda-ultra-larga" element={<ConsulenzaBandaUltraLarga />} />
          <Route path="/data-journalism" element={<DataJournalism />} />
          <Route path="/data-journalism/in-evidenza" element={<Evidenza />} />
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
      </main>
    </div>
  );
}

export default App;
