import { CV, LINKEDIN, GIJN, CARCERI } from "../data/profilo";

// percorso della foto nella cartella public/, es. "/foto.jpg"; con null non appare
const PHOTO = "/david.jpg";

// fascia di loghi "collaborazioni", nascosta dal 2026-12-06 (per rimetterla vedi il commento in fondo)
// larghezza (px) di ogni logo, calibrata a mano perché i file hanno margini interni diversi
const COLLABS = [
  { name: "Il Sole 24 Ore", href: "https://www.ilsole24ore.com", logo: "/logos/sole24ore.svg", width: 130 },
  { name: "Wired Italia", href: "https://www.wired.it", logo: "/logos/wired.svg", width: 150 },
  { name: "Senza Filtro", href: "https://www.informazionesenzafiltro.it", logo: "/logos/senzafiltro.svg", width: 150 },
  { name: "Aliseo Editoriale", href: "https://aliseoeditoriale.it", logo: "/logos/aliseo.png", width: 130 },
  { name: "SEC Newgate", href: "https://www.secnewgate.it", logo: "/logos/secnewgate.svg", width: 150 },
];

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function About() {
  return (
    <>
      {PHOTO && <img className="photo" src={PHOTO} alt="David Ruffini" />}
      <p>
        Sono uno statistico e un data journalist. Frequento il dottorato in Quantitative methods in
        Economics all'Università di Macerata e scrivo articoli basati sui dati, soprattutto per Il Sole 24 Ore.
      </p>
      <p>
        Tra i miei lavori c'è uno <a href={CARCERI} {...ext}>scraper</a> che ogni giorno aggiorna i dati
        sul sovraffollamento delle carceri italiane, segnalato dal{" "}
        <a href={GIJN} {...ext}>Global Investigative Journalism Network</a>.
      </p>
      <p>
        Prima del dottorato sono stato assegnista di ricerca all'Università Politecnica delle Marche e ho
        lavorato come data analyst e data engineer per clienti del settore finanziario e assicurativo. Ho
        scritto anche per Wired Italia, Senza Filtro e Aliseo Editoriale.
      </p>
      <p>
        Fuori dal lavoro mi trovi a fare calisthenics o muay thai, a leggere, a guardare un film o a cucinare.
      </p>
      <p>
        <a href={CV} {...ext}>curriculum</a> · <a href={LINKEDIN} {...ext}>linkedin</a>
      </p>
      {/* per rimettere i loghi:
      <h2 className="label">collaborazioni</h2>
      <div className="logos">
        {COLLABS.map((c) => (
          <a key={c.name} href={c.href} {...ext} aria-label={c.name}>
            <img src={c.logo} alt={c.name} style={{ width: c.width }} />
          </a>
        ))}
      </div> */}
    </>
  );
}
