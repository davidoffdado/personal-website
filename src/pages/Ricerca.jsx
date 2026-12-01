import { casiDi, fromCaso } from "../data/consulenza";
import Cta from "../components/Cta";
import Rows from "../components/Rows";

const dottorato = [
  ["programma", "Quantitative methods in Economics"],
  ["curriculum", "Mathematical, Statistical and Econometric Methods"],
  ["ateneo", "Università di Macerata, da novembre 2026"],
  ["temi di ricerca", "misture di distribuzioni, statistica bayesiana, teoria dei valori estremi, disuguaglianze di reddito"],
];

const competenze = [
  ["strumenti", "R, Python, Stata, SQL, Excel, Power BI, GitHub, D3.js"],
  ["attività", "modelli statistici, simulazione, web scraping, visualizzazioni e dashboard interattive"],
];

export default function Ricerca() {
  return (
    <div className="page-content">
      <h1 className="page-title">Ricerca</h1>
      <div className="intro">
        <p>
          Sono dottorando in Quantitative methods in Economics all'Università di Macerata, nel
          curriculum Mathematical, Statistical and Econometric Methods. Prima del dottorato sono
          stato assegnista di ricerca all'Università Politecnica delle Marche.
        </p>
      </div>

      <section className="block">
        <p className="section-label">dottorato</p>
        <dl className="kv block-body">
          {dottorato.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="block">
        <p className="section-label">lavori</p>
        <div className="block-body">
          <Rows items={casiDi("ricerca").map(fromCaso)} />
        </div>
      </section>

      <section className="block">
        <p className="section-label">competenze</p>
        <dl className="kv block-body">
          {competenze.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="block">
        <p className="section-label">collaborazioni</p>
        <div className="block-body">
          <Cta topic="ricerca">
            Lavori a un progetto di ricerca e pensi che possa esserti d'aiuto? Mi interessano
            collaborazioni, analisi dei dati e articoli scritti a più mani.
          </Cta>
          <Cta topic="statistica">
            Sei un'azienda o un ente e ti serve un'analisi statistica? Posso aiutarti con modelli,
            previsioni e analisi dei dati, dalla raccolta all'interpretazione dei risultati.
          </Cta>
        </div>
      </section>
    </div>
  );
}
