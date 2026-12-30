import { EMAIL, mailto } from "../data/contatti";
import { LINKEDIN, SUBSTACK, INSTAGRAM } from "../data/profilo";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Contatti() {
  return (
    <>
      <p className="lede">Se vuoi contattarmi, per qualsiasi motivo, scrivimi.</p>
      <p><a href={mailto()}>{EMAIL}</a></p>
      <p>
        <a href={LINKEDIN} {...ext}>linkedin</a> · <a href={SUBSTACK} {...ext}>substack</a> ·{" "}
        <a href={INSTAGRAM} {...ext}>instagram</a>
      </p>
    </>
  );
}
