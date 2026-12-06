// Preparazione - prossime uscite, conto alla rovescia, liste di visione
// (minima/estesa) e ripasso veloce. Le righe sono gli stessi titoli della
// Home: segnarli qui li segna ovunque.
import { useEffect, useState } from "react";
import { BY_ID, UPCOMING } from "../data/titles";
import { useT } from "../i18n";
import { go } from "../router";
import { useStore } from "../store";
import { fmtMin, fmtOut, watchedMin } from "../utils";
import { TitleRow } from "./TitleRow";

export function Prep() {
  const { t, lang } = useT();
  const { data } = useStore();
  const [upId, setUpId] = useState(UPCOMING[0]?.id);

  const u = UPCOMING.find((x) => x.id === upId) ?? UPCOMING[0];
  // Nessuna uscita annunciata (caso raro: tutte già uscite)
  if (!u) {
    return (
      <div className="page page-enter">
        <div className="page-head"><h1>{t("prep")}</h1><p>{t("prepSub")}</p></div>
        <p className="empty">{t("noUpcoming")}</p>
      </div>
    );
  }
  // Solo la lista ufficiale (Disney+); se non esiste ancora si mostra un avviso
  const items = u.list.map((id) => BY_ID[id]).filter(Boolean);
  const done = items.filter((d) => data.seen[d.id]).length;
  const total = items.reduce((a, d) => a + d.min, 0);
  const left = items.reduce((a, d) => a + d.min - watchedMin(d, data), 0); // serie: solo episodi mancanti

  return (
    <div className="page page-enter">
      <div className="page-head"><h1>{t("prep")}</h1><p>{t("prepSub")}</p></div>

      {/* Prossima uscita + conto alla rovescia + calendario */}
      <div className="panel" style={{ marginTop: 18 }}>
        <div className="release">
          <div>
            <span className="eyebrow">{t("next")}</span>
            <h2>{u.t[lang]}</h2>
            <div className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>{fmtOut(u.date, u.approx, lang)} · {u.approx ? t("dateApprox") : t("dateNote")}</div>
            {/* La scheda del titolo annunciato, con i collegamenti */}
            <button className="link-btn" style={{ marginTop: 8 }} onClick={() => go({ page: "title", id: u.id })}>{t("openCard")} →</button>
          </div>
          {/* Con il solo anno un conto alla rovescia non avrebbe senso */}
          {u.approx !== "y" && <Countdown date={u.date} />}
        </div>
        <div className="upcoming">
          {UPCOMING.map((x) => (
            <button key={x.id} className={x.id === u.id ? "on" : ""} onClick={() => setUpId(x.id)}>{x.t[lang]}<small>{fmtOut(x.date, x.approx, lang)}</small></button>
          ))}
        </div>
      </div>

      {/* Lista ufficiale (il ripasso veloce è stato tolto su richiesta) */}
      <div style={{ marginTop: 18 }}>
        <div className="panel">
          <h2>{t("officialList")}</h2>
          <div className="eyebrow" style={{ margin: "-6px 0 6px" }}>{t("officialListSrc")}</div>
          <div className="progress-row">
            <span>{t("progress")} <b>{done}/{items.length}</b></span>
            <span>{t("left")} <b>{fmtMin(left)}</b> / {fmtMin(total)}</span>
          </div>
          <div className="progress" style={{ "--w": `${items.length ? (done / items.length) * 100 : 0}%` } as React.CSSProperties}><i /></div>
          <div className="wl" style={{ marginTop: 8 }}>
            {items.length
              ? items.map((d) => <TitleRow key={d.id} d={d} />)
              : <div className="empty" style={{ padding: "14px 0" }}>{t("noOfficialList")}</div>}
          </div>
        </div>

      </div>
    </div>
  );
}

/** Conto alla rovescia aggiornato ogni secondo */
export function Countdown({ date }: { date: string }) {
  const { t } = useT();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.max(0, (new Date(date + "T00:00:00").getTime() - now) / 1000);
  const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), Math.floor(s % 60)];
  return (
    <div className="countdown">
      {(["d", "h", "m", "s"] as const).map((k, i) => (
        <div key={k}><b>{String(parts[i]).padStart(2, "0")}</b><span>{t(k)}</span></div>
      ))}
    </div>
  );
}
