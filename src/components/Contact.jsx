import { EMAIL, mailto } from "../data/contatti";

// invito generale a scrivere, in fondo alle pagine
export default function Contact() {
  return (
    <>
      <h2 className="label">contatti</h2>
      <p>
        Se vuoi contattarmi, per qualsiasi motivo, scrivimi a <a href={mailto()}>{EMAIL}</a>.
      </p>
    </>
  );
}
