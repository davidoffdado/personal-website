import { Link, NavLink } from "react-router-dom";
import { EMAIL, mailto } from "../data/contatti";

const LINKS = [
  { to: "/data-journalism", label: "data journalism" },
  { to: "/ricerca", label: "ricerca" },
  { to: "/about", label: "about" },
  { to: "/contatti", label: "contatti" },
];

// colonna fissa a sinistra (in cima su mobile): nome, menu, mail.
// la pagina attiva è in un blocco nero (classe active di NavLink, vale anche per le sottopagine)
export default function Sidebar() {
  return (
    <aside className="side">
      <Link className="side-name" to="/">David Ruffini</Link>
      <div className="side-who">Statistico e data journalist</div>
      <nav className="side-nav">
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
        ))}
      </nav>
      <div className="side-mail"><a href={mailto()}>{EMAIL}</a></div>
    </aside>
  );
}
