import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import Items from "../components/Items";
import Contact from "../components/Contact";

const yearOf = (a) => a.tags[1].slice(-4);
const years = [...new Set(articles.map(yearOf))];

// dal 2026-12-06: tutti gli articoli per anno; i grafici sono nella pagina "in evidenza" (link qui sotto).
// è la pagina linkata da Instagram: davidruffini.com/#/data-journalism
export default function DataJournalism() {
  return (
    <>
      <p className="lede">Tutti i miei articoli, dal più recente.</p>
      <p><Link to="/data-journalism/in-evidenza">guarda i lavori in evidenza</Link></p>
      {years.map((y) => (
        <section key={y}>
          <h2 className="label">{y}</h2>
          <Items articles={articles.filter((a) => yearOf(a) === y)} withYear={false} />
        </section>
      ))}
      <Contact />
    </>
  );
}
