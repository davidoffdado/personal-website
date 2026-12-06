import { Link } from "react-router-dom";
import { featuredWorks } from "../data/featured-works";
import { Embed } from "../components/EmbedCard";
import CarceriChart from "../components/CarceriChart";

// i lavori in evidenza in griglia 2x2 (una colonna su mobile); le carceri con il grafico D3
// della pagina del progetto al posto di Datawrapper, gli altri con l'embed Flourish
export default function Evidenza() {
  return (
    <>
      <p className="lede">Lavori in evidenza</p>
      <p><Link to="/data-journalism">tutti gli articoli</Link></p>
      <div className="ev-grid">
        {featuredWorks.map((w) => (
          <div key={w.id} className="ev-cell">
            <a className="item" href={w.url || w.link} target="_blank" rel="noopener noreferrer">
              <span className="item-title">{w.headline}</span>
              <span className="item-meta">{w.meta}</span>
            </a>
            {w.id === "main" ? <CarceriChart tall /> : <Embed html={w.embed} />}
          </div>
        ))}
      </div>
    </>
  );
}
