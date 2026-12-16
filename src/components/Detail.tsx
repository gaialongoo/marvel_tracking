// Scheda del titolo - pagina a sé (#/t/<id>), con pulsante Home.
// Sotto il voto due schede:
// - Panoramica: a sinistra episodi, sinossi/riassunto, post-credits; a destra
//   i collegamenti prima/dopo; sotto la mappa dei collegamenti a tutta larghezza
// - Commenti: i commenti della community (components/Comments.tsx)
import { useState } from "react";
import { BY_ID } from "../data/titles";
import { TEXTS } from "../data/texts";
import { disneyUrl } from "../data/disneyLinks";
import { GEMS, UNIVERSES } from "../data/meta";
import { useT } from "../i18n";
import { go, goBack } from "../router";
import { rate, setSeen, toggleEp, toggleSeen, toggleWatch, useStore } from "../store";
import type { Link, Title } from "../types";
import { epsSeen, fmtOut, hasEps, isNew, isSoon } from "../utils";
import { Comments } from "./Comments";
import { ConnectionMap } from "./ConnectionMap";
import { Gem } from "./Gem";
import { IconBookmark, IconCheckText, IconExternal } from "./Icons";
import { Spoiler } from "./Spoiler";
import { Thumb } from "./Thumb";

export function Detail({ id }: { id: string }) {
  const { t, lang } = useT();
  const d = BY_ID[id];
  // scheda scelta sotto il voto (riparte da Panoramica cambiando titolo)
  const [tab, setTab] = useState<"overview" | "comments">("overview");

  if (!d) {
    return (
      <div className="page">
        <button className="back" onClick={goBack}>{t("back")}</button>
        <p className="empty">{t("notFound")}</p>
      </div>
    );
  }

  // Contesto: Fase per l'MCU (o "Netflix" se senza Fase), nome dell'universo per gli altri
  const ctx = d.uni === "mcu"
    ? (d.phase ? `${t("phaseN")} ${d.phase} · ${d.saga ? t(d.saga) : ""}` : t("noPhase"))
    : UNIVERSES.find((u) => u.k === d.uni)?.[lang] ?? d.uni;
  const soon = isSoon(d);
  const comments = tab === "comments" && !soon;

  return (
    <div className="page page-enter">
      <button className="back" onClick={goBack}>{t("back")}</button>
      <Head d={d} ctx={ctx} />

      {/* Commenti: una colonna sola, senza collegamenti e mappa */}
      <div className={`detail-grid${comments ? " one" : ""}`} style={{ marginTop: 26 }}>
        <div>
          {/* Annunciato: niente voto, episodi, scene e commenti finché non esce */}
          {!soon && <Rating d={d} />}
          {!soon && (
            <div className="block d-tabs" role="tablist">
              <button role="tab" aria-selected={!comments} className={comments ? "" : "on"} onClick={() => setTab("overview")}>{t("tabOverview")}</button>
              <button role="tab" aria-selected={comments} className={comments ? "on" : ""} onClick={() => setTab("comments")}>{t("tabComments")}</button>
            </div>
          )}
          {comments ? <Comments d={d} /> : <>
            {!soon && hasEps(d) && <Episodes d={d} />}
            <Texts d={d} />
            {!soon && <PostCredits d={d} />}
            <ReRelease d={d} />
          </>}
        </div>
        {!comments && (
          <div>
            <div className="block">
              <span className="eyebrow">{t("links")}</span>
              <div className="links">
                <div><div className="eyebrow" style={{ marginBottom: 8 }}>{t("before")}</div><LinkList links={d.before} /></div>
                <div><div className="eyebrow" style={{ marginBottom: 8 }}>{t("after")}</div><LinkList links={d.after} /></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mappa a tutta larghezza sotto le due colonne (solo in Panoramica) */}
      {!comments && (
        <div className="block">
          <span className="eyebrow">{t("map")}</span>
          <div className="card" style={{ padding: "18px 20px" }}><ConnectionMap d={d} /></div>
        </div>
      )}
    </div>
  );
}

// Testata: miniatura, titoli, dati, pulsanti
function Head({ d, ctx }: { d: Title; ctx: string }) {
  const { t, lang } = useT();
  const { data } = useStore();
  const seen = !!data.seen[d.id];
  const inList = !!data.watch?.[d.id];
  const soon = isSoon(d);
  return (
    <div className="d-head">
      <Thumb d={d} large />
      <div>
        <div className="eyebrow">{ctx}</div>
        <h1>{d.t[lang]}</h1>
        {/* Titolo originale sotto quello italiano, se diverso */}
        {lang === "it" && d.t.en !== d.t.it && <div className="orig">{d.t.en}</div>}
        <div className="facts">
          {/* Annunciato: la data di uscita al posto di anno e durata */}
          {d.out && soon
            ? <span>{t("releaseDate")} <b>{fmtOut(d.out, d.approx, lang)}</b></span>
            : <span>{t("year")} <b>{d.y}</b></span>}
          {/* durata 0 = non ancora nota (titoli appena usciti dagli annunciati) */}
          {!soon && (hasEps(d) || d.min > 0) && <span>{t("duration")} <b>{hasEps(d) ? `${d.eps} ${t("eps")}` : `${d.min} ${t("min")}`}</b></span>}
          <span><b>{t(d.type)}</b></span>
          {isNew(d.id) && <span className="new-fact">{t("newTag")}</span>}
          {soon && <span className="soon-fact">{t("soonTag")}</span>}
          {/* Campi non ancora confermati da una fonte ufficiale */}
          {!soon && d.unverified.length > 0 && (
            <span style={{ color: "var(--red)" }} title={t("sample")}>
              {t("sample")}: {d.unverified.map((f) => t(`f_${f}` as const)).join(", ")}
            </span>
          )}
        </div>
        <div className="actions">
          {!soon && (
            <button className={`btn ${seen ? "done" : "primary"}`} onClick={() => toggleSeen(d.id)}>
              <IconCheckText /> {seen ? t("isSeen") : t("markSeen")}
            </button>
          )}
          {/* Lista "Da vedere": solo per i titoli non ancora visti */}
          {!seen && (
            <button className={`btn${inList ? " in-list" : ""}`} aria-pressed={inList} onClick={() => toggleWatch(d.id)}>
              <IconBookmark on={inList} /> {inList ? t("inWatch") : t("addWatch")}
            </button>
          )}
          <a className="btn" href={disneyUrl(d.id) ?? d.officialUrl ?? "https://www.marvel.com/"} target="_blank" rel="noopener noreferrer">
            {t("official")} <IconExternal />
          </a>
        </div>
      </div>
    </div>
  );
}

// Voto a Gemme: clic = voto; riclic sulla stessa gemma = azzera
function Rating({ d }: { d: Title }) {
  const { t, lang } = useT();
  const { data } = useStore();
  const r = data.rating[d.id] || 0;
  return (
    <div className="block">
      <div className="rate-head">
        <span className="eyebrow">{t("rating")}</span>
        <span className="score">{r || "–"}<small>/6</small></span>
      </div>
      <div className="rate">
        {GEMS.map((g, i) => (
          <button key={g.k} className={i < r ? "on" : ""} style={{ "--c": `var(--${g.k})` } as React.CSSProperties}
            onClick={() => rate(d.id, i + 1)} title={`${g[lang]} · ${i + 1}/6`} aria-label={`${g[lang]} ${i + 1}/6`}>
            <Gem index={i} on={i < r} />
          </button>
        ))}
      </div>
      {r === 6 && <div className="gauntlet">{t("gauntlet")}</div>}
    </div>
  );
}

// Episodi (serie e animazione)
function Episodes({ d }: { d: Title }) {
  const { t } = useT();
  const { data } = useStore();
  const n = d.eps as number;
  const done = epsSeen(data, d.id);
  const list = data.eps[d.id] || [];
  return (
    <div className="block">
      <div className="rate-head">
        <span className="eyebrow">{t("episodes")}</span>
        <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>{done}/{n}</span>
      </div>
      <div className="progress" style={{ "--w": `${(done / n) * 100}%`, margin: "8px 0 10px" } as React.CSSProperties}><i /></div>
      <div className="eps">
        {Array.from({ length: n }, (_, i) => i + 1).map((ep) => (
          <button key={ep} className={list.includes(ep) ? "on" : ""} onClick={() => toggleEp(d.id, ep)}>
            <IconCheckText /><span>{t("epN")} {ep}</span>
          </button>
        ))}
      </div>
      <div className="eps-tools">
        <button onClick={() => setSeen(d.id, true)}>{t("allEps")}</button>
        <button onClick={() => setSeen(d.id, false)}>{t("noEps")}</button>
      </div>
    </div>
  );
}

// Sinossi (senza spoiler) / riassunto completo (testi in data/texts)
function Texts({ d }: { d: Title }) {
  const { t, lang } = useT();
  const [tab, setTab] = useState<"syn" | "full">("syn");
  const tx = TEXTS[d.id];
  // Se il testo non c'è ancora, mostra il segnaposto grigio
  const body = (txt: string | undefined) =>
    txt ? <p>{txt}</p> : <p className="placeholder">{t("notWritten")}</p>;
  return (
    <div className="block card">
      <div className="inner-tabs">
        <button className={tab === "syn" ? "on" : ""} onClick={() => setTab("syn")}>{t("synopsis")}</button>
        <button className={tab === "full" ? "on" : ""} onClick={() => setTab("full")}>{t("full")}</button>
      </div>
      {tab === "syn" ? (
        <>{body(tx?.syn?.[lang])}<div className="src">{t("synSrc")}</div></>
      ) : (
        <><Spoiler>{body(tx?.full?.[lang])}</Spoiler><div className="src">{t("fullSrc")}</div></>
      )}
    </div>
  );
}

// Scene post-credits (ognuna nascosta come spoiler)
function PostCredits({ d }: { d: Title }) {
  const { t, lang } = useT();
  const pcs = TEXTS[d.id]?.pc ?? [];
  // Titolo appena uscito (aveva una data "out") di cui non sappiamo ancora
  // quante scene ci sono: niente "nessuna scena", ma "non ancora note"
  const unknown = !!d.out && !d.pc && d.unverified.includes("pc");
  return (
    <div className="block">
      <span className="eyebrow">{t("postcredits")} · {unknown ? "?" : d.pc}</span>
      <div className="card">
        {d.pc ? Array.from({ length: d.pc }, (_, i) => {
          // Nelle serie il testo inizia con "Episodio N · …": l'episodio non è
          // uno spoiler, quindi lo mostro fuori dalla sfocatura come etichetta
          const txt = pcs[i]?.[lang];
          const m = txt?.match(/^(?:Episodio|Episode) (\d+) · (.*)$/s);
          return (
            <div key={i} className="pc-item">
              <span className="n">{i + 1}</span>
              <div className="pc-body">
                {m && <span className="pc-ep">{t("epN")} {m[1]}</span>}
                <Spoiler>
                  {txt ? <p>{m ? m[2] : txt}</p> : <p className="placeholder">{t("notWritten")}</p>}
                </Spoiler>
              </div>
            </div>
          );
        }) : <div className="empty">{t(unknown ? "pcUnknown" : "noPc")}</div>}
      </div>
    </div>
  );
}

// Riedizione al cinema con scene nuove (es. Avengers: Endgame Encore):
// scene dopo i titoli aggiunte e cambiamenti nel film, tutti come spoiler
function ReRelease({ d }: { d: Title }) {
  const { t, lang } = useT();
  const re = TEXTS[d.id]?.re;
  if (!re) return null;
  const Item = ({ n, txt }: { n: number; txt: string }) => (
    <div className="pc-item">
      <span className="n">{n}</span>
      <div className="pc-body"><Spoiler><p>{txt}</p></Spoiler></div>
    </div>
  );
  return (
    <div className="block">
      <span className="eyebrow">{t("reRelease")} · {re.t[lang]}</span>
      <div className="re-meta mono">{fmtOut(re.date, undefined, lang)} · {re.note[lang]}</div>
      <div className="card">
        <div className="re-h">{t("reScenes")} · {re.pc.length}</div>
        {re.pc.map((x, i) => <Item key={i} n={i + 1} txt={x[lang]} />)}
        {re.changes && re.changes.length > 0 && <>
          <div className="re-h">{t("reChanges")} · {re.changes.length}</div>
          {re.changes.map((x, i) => <Item key={i} n={i + 1} txt={x[lang]} />)}
        </>}
      </div>
      <div className="src">{re.src}</div>
    </div>
  );
}

// Elenco dei collegamenti: cliccabili, con pallino "visto"
function LinkList({ links }: { links: Link[] }) {
  const { t, lang } = useT();
  const { data } = useStore();
  const valid = links.filter((l) => BY_ID[l.id]);
  if (!valid.length) return <div className="empty">{t("none")}</div>;
  return (
    <>
      {valid.map((l) => {
        const x = BY_ID[l.id];
        return (
          <button key={l.id} className="link" onClick={() => go({ page: "title", id: l.id })}>
            <Thumb d={x} />
            <div><b>{x.t[lang]}</b><small>{l.why[lang]}</small></div>
            <i className={`dot${data.seen[l.id] ? " on" : ""}`} />
          </button>
        );
      })}
    </>
  );
}
