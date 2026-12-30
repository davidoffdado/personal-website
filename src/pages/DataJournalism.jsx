import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import { casiDi } from "../data/consulenza";
import { SUBSTACK } from "../data/profilo";
import Items from "../components/Items";
import Contact from "../components/Contact";

const yearOf = (a) => a.tags[1].slice(-4);
const years = [...new Set(articles.map(yearOf))];

// dal 2026-12-06: tutti gli articoli per anno; i grafici sono nella pagina "in evidenza" (link qui sotto).
// è la pagina linkata da Instagram: davidruffini.com/#/data-journalism
export default function DataJournalism() {
  return (
    <>
      <p className="lede">Tutti i miei articoli e progetti di data journalism, dal più recente.</p>
      <p>
        guarda i <Link to="/data-journalism/in-evidenza">lavori in evidenza</Link> oppure leggi la mia{" "}
        <a href={SUBSTACK} target="_blank" rel="noopener noreferrer">newsletter</a>
      </p>
      <h2 className="label">progetti</h2>
      <div className="items">
        {casiDi("dj").map((c) => (
          <a key={c.title} className="item" href={c.url} target="_blank" rel="noopener noreferrer">
            <span className="item-title">{c.title}</span>
            <span className="item-meta">{c.client}, {c.year}</span>
          </a>
        ))}
      </div>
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
