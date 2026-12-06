import { EMAIL, mailto } from "../data/contatti";

export default function Contatti() {
  return (
    <>
      <p className="lede">Se vuoi contattarmi, per qualsiasi motivo, scrivimi.</p>
      <p><a href={mailto()}>{EMAIL}</a></p>
    </>
  );
}
