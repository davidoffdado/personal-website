export const EMAIL = "davidruffini98@gmail.com";

// i tre temi della pagina contatti; lo stesso oggetto della mail si usa nei banner "scrivimi"
// di ricerca, data journalism e analisi statistiche (per aziende ed enti, dalla pagina ricerca)
export const TOPICS = {
  ricerca: {
    title: "Statistica e ricerca",
    desc: "Collaborazioni su progetti di ricerca, analisi dei dati, articoli scritti a più mani e didattica.",
    subject: "Collaborazione: statistica e ricerca",
    works: "/ricerca",
    worksLabel: "vedi la ricerca",
  },
  dj: {
    title: "Data journalism",
    desc: "Inchieste e articoli basati sui dati, grafici e pezzi interattivi, talk ed eventi sul tema.",
    subject: "Collaborazione: data journalism",
    works: "/data-journalism",
    worksLabel: "vedi i lavori",
  },
  statistica: {
    title: "Analisi statistiche",
    desc: "Per aziende ed enti: modelli, previsioni e analisi dei dati, dalla raccolta all'interpretazione.",
    subject: "Collaborazione: analisi statistiche",
    works: "/ricerca",
    worksLabel: "vedi i lavori",
  },
};

// oggetto generico, usato quando non c'è un tema (dal 2026-12-06 i banner e i contatti sono generali)
export const SUBJECT = "Dal tuo sito";

export const mailto = (topic) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(TOPICS[topic]?.subject ?? SUBJECT)}`;
