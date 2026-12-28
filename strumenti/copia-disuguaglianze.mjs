// Copia "Le disuguaglianze economiche in Italia" in dist/disuguaglianze: online è davidruffini.com/disuguaglianze/
// L'originale sta nella sua repo (ricchezza-italia, cartella docs): si modifica là, poi qui basta `npm run deploy`.
import { cpSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const da = process.env.DISUGUAGLIANZE || fileURLToPath(new URL("../../In corso/reddito_italia/docs", import.meta.url));
if (!existsSync(da + "/index.html")) {
  console.error("Non trovo il sito delle disuguaglianze in: " + da + "\nPubblicazione fermata, altrimenti sparirebbe dal sito. Indica la cartella con la variabile DISUGUAGLIANZE.");
  process.exit(1);
}
cpSync(da, fileURLToPath(new URL("../dist/disuguaglianze", import.meta.url)), { recursive: true });
console.log("Copiato in dist/disuguaglianze");
