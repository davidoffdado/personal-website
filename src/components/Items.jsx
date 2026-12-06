// elenco di articoli: titolo sopra, testata e data sotto; all'hover il titolo si evidenzia in nero
const MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];

// "27.11.2026" -> "27 nov 2026" (o "27 nov" con withYear = false)
const dataBreve = (d, withYear = true) => {
  const [g, m, a] = d.split(".");
  return `${+g} ${MESI[+m - 1]}${withYear ? " " + a : ""}`;
};

export default function Items({ articles, withYear = true }) {
  return (
    <div className="items">
      {articles.map((a) => (
        <a key={a.url + a.title} className="item" href={a.url} target="_blank" rel="noopener noreferrer">
          <span className="item-title">{a.title}</span>
          <span className="item-meta">{a.tags[0]}, {dataBreve(a.tags[1], withYear)}</span>
        </a>
      ))}
    </div>
  );
}
