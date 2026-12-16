// Commenti della community - scheda "Commenti" di ogni titolo.
// Passa tutto dal backend (api.ts, worker/). Dietro, su Supabase (vedi
// supabase/schema.sql): tabelle comments e comment_likes, funzione
// comment_ratings (il voto attuale di chi ha commentato, solo su quel titolo).
// Le regole vere stanno nel database: per scrivere servono il @tag e il
// titolo segnato come visto; i commenti delle persone bloccate non arrivano.
import { api } from "./api";
import type { Person } from "./friends";
import { flush } from "./store";

/** Un commento (o una risposta) come lo manda il backend */
export interface Comment {
  id: number;
  parent: number | null;   // commento a cui risponde (null = commento principale)
  body: string;
  user: Person;            // autore: @tag, nome, avatar
  created: string;         // data di scrittura (ISO)
  edited: boolean;         // modificato dopo la scrittura
  rating: number;          // voto attuale dell'autore sul titolo (0 = nessuno; solo commenti principali)
  likes: number;           // quanti "mi piace"
  liked: boolean;          // ci ho messo "mi piace" io
  mine: boolean;           // l'ho scritto io
}

/**
 * Esito di un'azione: null = ok, altrimenti cosa è andato storto
 * - missing: tabelle non ancora create (schema.sql da eseguire)
 * - denied:  il database non lo permette (niente @tag o titolo non visto)
 * - duplicate: c'è già un mio commento principale su questo titolo
 * - error: altro (rete, server)
 */
export type CommentErr = "missing" | "denied" | "duplicate" | "error" | null;

const errOf = (e: string): Exclude<CommentErr, null> =>
  e === "missing" || e === "denied" || e === "duplicate" ? e : "error";

/** Commenti di un titolo (in ordine di scrittura), oppure il motivo dell'errore */
export async function loadComments(titleId: string): Promise<Comment[] | "missing" | "error"> {
  const r = await api<{ comments: Comment[] }>(`/comments/${encodeURIComponent(titleId)}`);
  if (!r.ok) return r.error === "missing" ? "missing" : "error";
  return r.data.comments;
}

/**
 * Scrive un commento (parent = id del commento a cui rispondo).
 * Prima salvo subito i miei dati: il database controlla che il titolo sia
 * segnato come visto, e il segno potrebbe essere ancora in attesa di salvataggio.
 */
export async function postComment(titleId: string, body: string, parent: number | null = null): Promise<CommentErr> {
  await flush();
  const r = await api(`/comments/${encodeURIComponent(titleId)}`, "POST", { body: body.trim(), parent });
  return r.ok ? null : errOf(r.error);
}

/** Modifica il testo di un mio commento */
export async function editComment(id: number, body: string): Promise<CommentErr> {
  const r = await api(`/comment/${id}`, "PUT", { body: body.trim() });
  return r.ok ? null : errOf(r.error);
}

/** Cancella un mio commento (con le sue risposte) */
export async function deleteComment(id: number): Promise<CommentErr> {
  const r = await api(`/comment/${id}`, "DELETE");
  return r.ok ? null : errOf(r.error);
}

/** Mette (on = true) o toglie "mi piace" */
export async function likeComment(id: number, on: boolean): Promise<CommentErr> {
  const r = await api(`/comment/${id}/like`, on ? "POST" : "DELETE");
  return r.ok ? null : errOf(r.error);
}

/** Segnala un commento a chi gestisce il sito (con una nota facoltativa) */
export async function reportComment(id: number, note: string): Promise<CommentErr> {
  const r = await api("/reports/comment", "POST", { comment: id, note: note.trim().slice(0, 300) });
  return r.ok ? null : errOf(r.error);
}

/** Lunghezza massima di un commento (la stessa del database) */
export const MAX_COMMENT = 1000;
