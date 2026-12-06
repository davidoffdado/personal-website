import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

// tasso di affollamento nazionale, dallo stesso foglio Google che lo scraper aggiorna ogni mattina
// (lo usa anche la pagina "Lo stato delle carceri italiane"): il grafico è sempre aggiornato
const CSV = "https://docs.google.com/spreadsheets/d/1REAvN1QFv3IzkbHbI7AICLAhDICeh9Vvd4f_Xk-6vOs/export?format=csv&gid=594867098";

let cache = null;
const load = () =>
  (cache ??= fetch(CSV)
    .then((r) => r.text())
    .then((t) =>
      d3
        .csvParse(t, (r) => {
          const v = String(r.tasso_sovraffollamento_nazionale ?? "").trim();
          // cella vuota = giorno senza dato: si scarta, non vale 0
          return { data: d3.timeParse("%Y-%m-%d")(r.data), tasso: v === "" ? NaN : +v.replace(",", ".") };
        })
        .filter((r) => r.data && !isNaN(r.tasso))
    ));

const fmt = (v) => v.toFixed(1).replace(".", ",") + "%";

// stesso disegno della pagina del progetto: linea nera, in grigio i periodi di almeno 7 giorni
// con lo stesso valore (il Ministero non ha aggiornato i dati)
function draw(el, rows, H) {
  const W = el.clientWidth || 540;
  const m = { top: 20, right: 16, bottom: 30, left: 44 };
  const x = d3.scaleTime().domain(d3.extent(rows, (r) => r.data)).range([m.left, W - m.right]);
  const y = d3
    .scaleLinear()
    .domain([Math.floor(d3.min(rows, (r) => r.tasso)) - 1, Math.ceil(d3.max(rows, (r) => r.tasso)) + 1])
    .nice()
    .range([H - m.bottom, m.top]);

  const fermi = [];
  for (let i = 0; i < rows.length; ) {
    let j = i;
    while (j + 1 < rows.length && rows[j + 1].tasso.toFixed(6) === rows[i].tasso.toFixed(6)) j++;
    if (j - i + 1 >= 7) fermi.push([rows[i].data, rows[j].data]);
    i = j + 1;
  }
  const mese = (d) => (d.getMonth() === 0 ? d.getFullYear() : d.toLocaleString("it", { month: "short" }));
  const last = rows.at(-1);

  el.innerHTML = "";
  const svg = d3
    .select(el)
    .append("svg")
    .attr("viewBox", `0 0 ${W} ${H}`)
    .attr("role", "img")
    .attr("aria-label", "Andamento del tasso di affollamento carcerario nazionale");
  svg.selectAll(".f").data(fermi).join("rect")
    .attr("x", (f) => x(f[0])).attr("width", (f) => x(f[1]) - x(f[0]))
    .attr("y", m.top).attr("height", H - m.top - m.bottom).attr("fill", "#eee");
  svg.selectAll(".g").data(y.ticks(5)).join("line")
    .attr("x1", m.left).attr("x2", W - m.right).attr("y1", y).attr("y2", y).attr("stroke", "#e5e5e5");
  svg.selectAll(".yl").data(y.ticks(5)).join("text")
    .attr("x", m.left - 6).attr("y", (v) => y(v) + 4).attr("text-anchor", "end").attr("fill", "#777")
    .text((v) => v + "%");
  svg.selectAll(".xl").data(x.ticks(d3.timeMonth.every(W < 520 ? 3 : 2))).join("text")
    .attr("x", x).attr("y", H - m.bottom + 18).attr("text-anchor", "middle").attr("fill", "#777").text(mese);
  svg.append("path").datum(rows)
    .attr("fill", "none").attr("stroke", "#111").attr("stroke-width", 2)
    .attr("d", d3.line().x((r) => x(r.data)).y((r) => y(r.tasso)).curve(d3.curveMonotoneX));
  svg.append("text")
    .attr("x", x(last.data)).attr("y", y(last.tasso) - 14).attr("text-anchor", "end")
    .attr("font-weight", 700).attr("fill", "#111")
    .attr("stroke", "#fff").attr("stroke-width", 4).attr("paint-order", "stroke")
    .text(fmt(last.tasso));

  // al passaggio del mouse (o col dito): data e valore del giorno
  const hover = svg.append("g").style("display", "none");
  hover.append("line").attr("y1", m.top).attr("y2", H - m.bottom).attr("stroke", "#111").attr("stroke-dasharray", "2 2");
  hover.append("circle").attr("r", 4).attr("fill", "#111").attr("stroke", "#fff").attr("stroke-width", 2);
  const tip = d3.select(el).append("div").attr("class", "chart-tip").style("display", "none");
  const bis = d3.bisector((r) => r.data).center;
  svg
    .on("pointermove", (ev) => {
      const s = el.clientWidth / W;
      const [px] = d3.pointer(ev);
      const r = rows[bis(rows, x.invert(px))];
      const cx = x(r.data), cy = y(r.tasso);
      hover.style("display", null).select("line").attr("x1", cx).attr("x2", cx);
      hover.select("circle").attr("cx", cx).attr("cy", cy);
      tip.style("display", null)
        .style("left", Math.min(cx * s + 10, el.clientWidth - 130) + "px")
        .style("top", Math.max(0, cy * s - 45) + "px")
        .html(`<strong>${r.data.toLocaleDateString("it")}</strong><br>${fmt(r.tasso)}`);
    })
    .on("pointerleave", () => {
      hover.style("display", "none");
      tip.style("display", "none");
    });
}

// tall: nella griglia 2x2 è alto quanto i grafici Flourish accanto
export default function CarceriChart({ tall = false }) {
  const ref = useRef(null);
  const [errore, setErrore] = useState(false);

  useEffect(() => {
    let rows = null;
    const el = ref.current;
    const redraw = () => {
      if (!rows || !el) return;
      const W = el.clientWidth || 540;
      // nella griglia su due colonne alto come i Flourish (600px con la nota), da solo più basso
      const H = tall && window.matchMedia("(min-width: 761px)").matches ? 560 : Math.round(Math.min(360, W * 0.66));
      draw(el, rows, H);
    };
    load()
      .then((r) => { rows = r; redraw(); })
      .catch(() => setErrore(true));
    const ro = new ResizeObserver(redraw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [tall]);

  return (
    <>
      <div ref={ref} className="carceri-chart" />
      {errore && <p className="note">Non è stato possibile caricare i dati.</p>}
      <p className="note">
        In grigio i periodi in cui il Ministero della Giustizia non ha aggiornato i dati. Fonte: Ministero della Giustizia.
      </p>
    </>
  );
}
