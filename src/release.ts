// Uscite a mezzanotte: l'elenco dei titoli usciti (DATA, SOON, UPCOMING in
// data/titles.ts) si calcola una volta sola, quando la pagina si apre. Se la
// pagina resta aperta mentre scatta la mezzanotte del giorno di uscita di un
// titolo, la ricarico: così il titolo diventa subito segnabile come visto ed
// esce dalla Preparazione, senza che serva ricaricare a mano.
import { SOON } from "./data/titles";
import { localToday } from "./utils";

// true se almeno un titolo "In arrivo" ora è uscito (la sua data è arrivata)
const someoneCameOut = () => SOON.some((d) => (d.out as string) <= localToday());

export function watchReleases() {
  // Niente in arrivo: non serve controllare
  if (SOON.length === 0) return;

  // Controllo e, se è uscito qualcosa, ricarico la pagina
  const check = () => { if (someoneCameOut()) location.reload(); };

  // Un timer per ogni mezzanotte (1 secondo dopo, per sicurezza)
  const schedule = () => {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
    setTimeout(() => { check(); schedule(); }, next.getTime() - now.getTime());
  };
  schedule();

  // Il telefono rallenta i timer delle schede in secondo piano: controllo
  // anche quando si torna sulla pagina (es. app riaperta la mattina dopo)
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") check();
  });
}
