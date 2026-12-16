// Commenti della community - scheda "Commenti" della pagina di un titolo.
// - in alto il mio commento (o il riquadro per scriverlo);
// - poi gli altri: prima quelli degli amici (bordo oro, etichetta "Amico"),
//   poi i più apprezzati, poi i più recenti; le risposte sotto ogni commento;
// - se non ho ancora visto il titolo i commenti sono sfocati (si aprono uno a uno);
// - accanto a chi non è mio amico c'è "Aggiungi": le sue statistiche le vedo
//   solo dopo che accetta (lo decide il database, vedi supabase/schema.sql).
import { useCallback, useEffect, useState } from "react";
import {
  MAX_COMMENT, deleteComment, editComment, likeComment, loadComments, postComment, reportComment,
  type Comment, type CommentErr,
} from "../comments";
import { acceptRequest, relationOf, sendRequest, useFriends } from "../friends";
import { useHandle } from "../handle";
import { useT, type StrKey } from "../i18n";
import { isOffensive } from "../moderation";
import { go } from "../router";
import { useStore } from "../store";
import { showToast } from "../toast";
import type { Title } from "../types";
import { Avatar } from "./Avatar";
import { GemsRow } from "./Gem";
import { IconHeart, IconReply } from "./Icons";
import { Spoiler } from "./Spoiler";

/** Testo dell'errore di un'azione */
const ERR: Record<Exclude<CommentErr, null>, StrKey> = {
  missing: "cmMissing", denied: "cmDenied", duplicate: "cmDuplicate", error: "cmError",
};

export function Comments({ d }: { d: Title }) {
  const { t } = useT();
  const { data } = useStore();
  const { handle } = useHandle();
  useFriends(); // per ridisegnare quando cambia un'amicizia (etichetta "Amico", pulsante Aggiungi)
  const seen = !!data.seen[d.id];
  const [list, setList] = useState<Comment[] | "loading" | "missing" | "error">("loading");

  // Carico (e ricarico dopo ogni azione) i commenti del titolo
  const reload = useCallback(async () => {
    const r = await loadComments(d.id);
    setList(r);
  }, [d.id]);
  useEffect(() => { void reload(); }, [reload]);

  /** Esegue un'azione: se va male mostra l'avviso, poi ricarica l'elenco */
  const run = async (p: Promise<CommentErr>, okMsg?: StrKey) => {
    const err = await p;
    if (err) showToast(t(ERR[err]), true);
    else if (okMsg) showToast(t(okMsg));
    await reload();
    return !err;
  };

  if (list === "loading") return <div className="block"><p className="muted-p">…</p></div>;
  if (list === "missing" || list === "error") {
    return <div className="block"><p className="empty">{t(list === "missing" ? "cmMissing" : "cmLoadError")}</p></div>;
  }

  const top = list.filter((c) => c.parent === null);
  const mine = top.find((c) => c.mine);
  const isFriend = (c: Comment) => relationOf(c.user.id) === "friend";
  // Ordine: amici, poi più "mi piace", poi più recenti
  const others = top.filter((c) => !c.mine).sort((a, b) =>
    Number(isFriend(b)) - Number(isFriend(a)) || b.likes - a.likes || b.created.localeCompare(a.created));
  const repliesOf = (id: number) => list.filter((c) => c.parent === id);
  // Per scrivere servono il @tag e il titolo segnato come visto (lo ricontrolla il database)
  const canWrite = !!handle && seen;

  return (
    <div className="block comments">
      {/* Il mio commento, oppure il riquadro per scriverlo (o il motivo per cui non posso) */}
      {mine ? (
        <>
          <span className="eyebrow">{t("cmYours")}</span>
          <Thread c={mine} replies={repliesOf(mine.id)} seen={seen} canWrite={canWrite} d={d} run={run} />
        </>
      ) : !handle ? (
        <div className="cm-gate card">
          <p>{t("cmNeedTag")}</p>
          <button className="btn" onClick={() => go({ page: "profile" })}>{t("cmGoProfile")}</button>
        </div>
      ) : !seen ? (
        <div className="cm-gate card"><p>{t("cmNeedSeen")}</p></div>
      ) : (
        <Composer
          placeholder={t("cmPh")} submit={t("cmPost")} note={t("cmRatingNote")}
          onSend={(text) => run(postComment(d.id, text))}
        />
      )}

      {/* Gli altri commenti */}
      <div className="cm-head">
        <span className="eyebrow">{t("tabComments")} · {top.length}</span>
        {others.length > 1 && <span className="cm-order">{t("cmOrder")}</span>}
      </div>
      {!seen && others.length > 0 && <p className="cm-note">{t("cmBlurNote")}</p>}
      {others.length === 0 && !mine && <p className="empty">{t("cmEmpty")}</p>}
      {others.map((c) => (
        <Thread key={c.id} c={c} replies={repliesOf(c.id)} seen={seen} canWrite={canWrite} d={d} run={run} />
      ))}
    </div>
  );
}

type Run = (p: Promise<CommentErr>, okMsg?: StrKey) => Promise<boolean>;

/** Un commento principale con le sue risposte e il riquadro per rispondere */
function Thread({ c, replies, seen, canWrite, d, run }: {
  c: Comment; replies: Comment[]; seen: boolean; canWrite: boolean; d: Title; run: Run;
}) {
  const { t } = useT();
  const [replying, setReplying] = useState(false);
  return (
    <div className="cm-thread">
      <Item c={c} seen={seen} run={run} onReply={canWrite ? () => setReplying((v) => !v) : undefined} />
      {(replies.length > 0 || replying) && (
        <div className="cm-replies">
          {replies.map((r) => <Item key={r.id} c={r} seen={seen} run={run} />)}
          {replying && (
            <Composer
              small placeholder={t("cmReplyPh")} submit={t("cmReply")}
              onCancel={() => setReplying(false)}
              onSend={async (text) => {
                const ok = await run(postComment(d.id, text, c.id));
                if (ok) setReplying(false);
                return ok;
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

/** Un commento: autore, voto, testo e azioni */
function Item({ c, seen, run, onReply }: { c: Comment; seen: boolean; run: Run; onReply?: () => void }) {
  const { t, lang } = useT();
  const [mode, setMode] = useState<"view" | "edit" | "report">("view");
  const rel = relationOf(c.user.id);
  const friend = rel === "friend";
  const who = c.user.name || `@${c.user.handle}`;
  // clic sull'autore: la sua pagina (le statistiche le vedo solo se siamo amici)
  const open = () => {
    if (c.mine) go({ page: "profile" });
    else if (c.user.handle !== "?") go({ page: "friend", tag: c.user.handle });
  };
  const date = new Date(c.created).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className={`cm${friend ? " friend" : ""}${c.mine ? " mine" : ""}`}>
      <div className="cm-top">
        <button className="cm-av" onClick={open} aria-label={who}>
          <Avatar k={c.user.avatar ?? undefined} size={34} fallback={c.user.name || c.user.handle} />
        </button>
        <div className="cm-who">
          <button className="cm-name" onClick={open}>
            <b>{who}</b>{c.user.name && <small className="mono">@{c.user.handle}</small>}
          </button>
          <div className="cm-meta">
            {friend && <span className="cm-tag gold">{t("cmFriend")}</span>}
            {c.mine && <span className="cm-tag">{t("cmYou")}</span>}
            {c.rating > 0 && <GemsRow n={c.rating} />}
            <span className="mono">{date}{c.edited ? ` · ${t("cmEdited")}` : ""}</span>
          </div>
        </div>
        {/* Amicizia: chiedila da qui (o accetta quella ricevuta) */}
        {!c.mine && c.user.handle !== "?" && rel === "none" && (
          <button className="btn cm-add" onClick={async () => { await sendRequest(c.user.id); showToast(t("frSent")); }}>{t("frAdd")}</button>
        )}
        {!c.mine && rel === "outgoing" && <span className="cm-pending mono">{t("frPending")}</span>}
        {!c.mine && rel === "incoming" && (
          <button className="btn primary cm-add" onClick={async () => { await acceptRequest(c.user.id); showToast(t("frAccepted")); }}>{t("frAccept")}</button>
        )}
      </div>

      {/* Testo: sfocato se non ho visto il titolo (i miei commenti no) */}
      {mode === "edit" ? (
        <Composer
          small initial={c.body} placeholder={t("cmPh")} submit={t("cmSave")}
          onCancel={() => setMode("view")}
          onSend={async (text) => {
            const ok = await run(editComment(c.id, text));
            if (ok) setMode("view");
            return ok;
          }}
        />
      ) : !seen && !c.mine ? (
        <Spoiler><p className="cm-body">{c.body}</p></Spoiler>
      ) : (
        <p className="cm-body">{c.body}</p>
      )}

      {mode === "report" && (
        <Composer
          small placeholder={t("cmReportPh")} submit={t("cmReportSend")} allowEmpty max={300}
          onCancel={() => setMode("view")}
          onSend={async (text) => {
            const ok = await run(reportComment(c.id, text), "cmReported");
            if (ok) setMode("view");
            return ok;
          }}
        />
      )}

      {/* Azioni */}
      {mode === "view" && (
        <div className="cm-acts">
          <button className={`cm-like${c.liked ? " on" : ""}`} aria-pressed={c.liked} title={t("cmLike")}
            onClick={() => run(likeComment(c.id, !c.liked))}>
            <IconHeart on={c.liked} /> {c.likes > 0 && <span className="mono">{c.likes}</span>}
          </button>
          {onReply && <button onClick={onReply}><IconReply /> {t("cmReply")}</button>}
          {c.mine ? <>
            <button onClick={() => setMode("edit")}>{t("cmEdit")}</button>
            <button onClick={() => { if (confirm(t("cmDelConfirm"))) void run(deleteComment(c.id)); }}>{t("cmDelete")}</button>
          </> : (
            <button className="cm-report" onClick={() => setMode("report")}>{t("cmReport")}</button>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Riquadro per scrivere (commento, risposta, modifica o segnalazione).
 * onSend restituisce true se è andato a buon fine (allora si svuota).
 */
function Composer({ placeholder, submit, onSend, onCancel, note, initial = "", small = false, allowEmpty = false, max = MAX_COMMENT }: {
  placeholder: string; submit: string; onSend: (text: string) => Promise<boolean>; onCancel?: () => void;
  note?: string; initial?: string; small?: boolean; allowEmpty?: boolean; max?: number;
}) {
  const { t } = useT();
  const [text, setText] = useState(initial);
  const [busy, setBusy] = useState(false);
  const empty = !text.trim();
  const send = async () => {
    if ((empty && !allowEmpty) || busy) return;
    // stesso filtro delle parole offensive usato per @tag, nome e frase
    if (!empty && isOffensive(text)) { showToast(t("cmOffensive"), true); return; }
    setBusy(true);
    const ok = await onSend(text);
    setBusy(false);
    if (ok) setText("");
  };
  return (
    <div className={`cm-compose${small ? " small" : " card"}`}>
      <textarea value={text} maxLength={max} rows={small ? 2 : 3} placeholder={placeholder}
        onChange={(e) => setText(e.target.value)} />
      <div className="cm-compose-foot">
        <span className="mono">{text.length}/{max}</span>
        {note && <span className="cm-note-s">{note}</span>}
        <span className="cm-btns">
          {onCancel && <button className="btn" onClick={onCancel}>{t("cmCancel")}</button>}
          <button className="btn primary" disabled={(empty && !allowEmpty) || busy} onClick={send}>{submit}</button>
        </span>
      </div>
    </div>
  );
}
