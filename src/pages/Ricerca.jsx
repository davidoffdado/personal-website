import { RICERCA, TEMI } from "../data/profilo";
import Contact from "../components/Contact";

// i lavori di ricerca (superspreader, banda ultra larga) sono nascosti dal 2026-12-06:
// le pagine restano su /ricerca/superspreader e /ricerca/banda-ultra-larga
export default function Ricerca() {
  return (
    <>
      <p className="lede">{RICERCA}</p>
      <h2 className="label">temi</h2>
      <p>{TEMI}</p>
      <Contact />
    </>
  );
}
