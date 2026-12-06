// Forma dei testi di un titolo (vedi texts/index.ts)
import type { I18nText } from "../../types";

export interface TitleTexts {
  syn?: I18nText;   // sinossi senza spoiler
  full?: I18nText;  // riassunto completo con spoiler
  pc?: (I18nText | null)[];  // scene dopo i titoli, in ordine (null = non ancora confermata da una fonte)
  re?: ReRelease;   // riedizione al cinema con scene nuove
}

/** Riedizione al cinema con scene aggiunte (es. Avengers: Endgame Encore) */
export interface ReRelease {
  t: I18nText;          // titolo della riedizione
  date: string;         // uscita al cinema (AAAA-MM-GG)
  note: I18nText;       // breve nota (dove è uscita, cosa cambia)
  pc: I18nText[];       // scene dopo i titoli nuove
  changes?: I18nText[]; // cambiamenti dentro il film (finale, scene ripristinate)
  src: string;          // fonti
}
