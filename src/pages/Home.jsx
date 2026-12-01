import { Link } from "react-router-dom";
import { articles, fromArticle } from "../data/articles";
import { casiDi, fromCaso } from "../data/consulenza";
import Rows from "../components/Rows";

const SECTIONS = [
  { to: "/ricerca", title: "Ricerca", desc: "Dottorando in Quantitative Methods in Economics, Macerata." },
  { to: "/data-journalism", title: "Data journalism", desc: "Articoli, grafici interattivi e progetti di visual journalism." },
];

// progetti in home: prima quelli di data journalism, poi quelli di ricerca
const progetti = [...casiDi("dj"), ...casiDi("ricerca")].slice(0, 4);

export default function Home() {
  return (
    <div className="home">
      <header className="hero">
        <h1>Ciao, sono David. Lavoro con i <mark>dati</mark>.</h1>
        <p>
          Statistico e data journalist. Frequento il dottorato in Quantitative Methods in Economics
          all'Università di Macerata e scrivo principalmente per <span className="nowrap">Il Sole 24 Ore</span>.
        </p>
      </header>

      <section className="block">
        <p className="section-label">cosa faccio</p>
        <div className="cards cards-2">
          {SECTIONS.map((s) => (
            <Link key={s.to} className="card" to={s.to}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="block">
        <p className="section-label">ultimi articoli</p>
        <div className="block-body">
          <Rows items={articles.slice(0, 3).map(fromArticle)} />
          <Link className="more" to="/data-journalism">tutti gli articoli</Link>
        </div>
      </section>

      <section className="block">
        <p className="section-label">progetti</p>
        <div className="block-body">
          <Rows items={progetti.map(fromCaso)} />
        </div>
      </section>
    </div>
  );
}
