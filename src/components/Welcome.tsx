// Benvenuto - mini guida in 4 schede al primo accesso
// 1. scegli universo e ordine   2. segna i visti e vota   3. amici e badge
// 4. commenti della community
// Si sfoglia con Avanti/Indietro (o le frecce della tastiera), si chiude con
// «Salta», con Esc o con «Inizia» nell'ultima scheda.
// Una volta chiusa non riappare: lo ricorda il profilo (introDone), quindi
// vale su tutti i dispositivi. Dal Profilo «Rivedi la guida» la riapre.
//
// Novità: chi aveva già visto la guida prima di una funzione nuova la scopre
// con un popup che compare una volta sola (componente News qui sotto). Per
// una novità futura basta cambiare LATEST_NEWS e i testi di NEWS.
import { useEffect, useState } from "react";
import { DOOR_COLOR, DOOR_SYMBOL } from "../data/universeArt";
import { useT } from "../i18n";
import { setProfile, useStore } from "../store";
import { Avatar } from "./Avatar";
import { Gem } from "./Gem";
import { IconBookmark, IconCheck, IconHeart } from "./Icons";

/** Ultima novità: chi ha nel profilo un valore diverso vede il popup */
export const LATEST_NEWS = "comments";

/** Testi delle schede (italiano e inglese) */
const STEPS = {
  it: [
    { h: "Scegli da dove partire", p: "Nel Catalogo trovi tutto l'universo Marvel diviso per universi (MCU, X-Men, Sony…). Puoi vederlo in ordine di uscita, cronologico, per Fase o seguire un percorso su un personaggio. Le tue scelte preferite si salvano nel Profilo." },
    { h: "Segna e vota", p: "Tocca la spunta per segnare un titolo come visto (nelle serie anche episodio per episodio) e dagli un voto da 1 a 6 Gemme dell'Infinito. Con il segnalibro lo metti nella lista «Da vedere». In Home trovi sempre il prossimo da guardare." },
    { h: "Amici e badge", p: "Scegli un @tag nel Profilo per farti trovare dagli amici e confrontare cosa avete visto. Ogni titolo visto ti fa salire di livello nei badge: prova a prenderli tutti d'oro!" },
    { h: "Commenti della community", p: "Nella scheda di ogni titolo, sotto il voto, apri «Commenti»: leggi cosa ne pensano gli altri, metti mi piace e rispondi. Quelli dei tuoi amici sono in evidenza. Per scrivere segna il titolo come visto: se non l'hai ancora visto i commenti restano sfocati, niente spoiler." },
  ],
  en: [
    { h: "Pick where to start", p: "The Catalogue holds the whole Marvel universe, split by universe (MCU, X-Men, Sony…). View it in release or chronological order, by Phase, or follow a character's path. Your favourite settings are saved in your Profile." },
    { h: "Check off and rate", p: "Tap the tick to mark a title as watched (series episode by episode, too) and rate it from 1 to 6 Infinity Stones. The bookmark adds it to your watchlist. Home always shows what to watch next." },
    { h: "Friends and badges", p: "Pick an @tag in your Profile so friends can find you and compare what you've watched. Every title you watch levels up your badges: try to get them all gold!" },
    { h: "Community comments", p: "On every title page, under your rating, open «Comments»: read what others think, like and reply. Your friends' comments stand out. To write one, mark the title as seen: if you haven't seen it yet, comments stay blurred, no spoilers." },
  ],
};

/** Disegnino in cima a ogni scheda, fatto con i pezzi dell'app */
function Art({ step }: { step: number }) {
  if (step === 0) return (
    <div className="wl-doors">
      {["mcu", "xmen", "sony"].map((k) => (
        <div key={k} className="wl-door" style={{ background: DOOR_COLOR[k] }}>
          <svg viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: DOOR_SYMBOL[k] ?? "" }} />
        </div>
      ))}
    </div>
  );
  if (step === 1) return (
    <div className="wl-mark">
      <span className="wl-tick"><IconCheck /></span>
      <span className="wl-gems">{[0, 1, 2, 3, 4, 5].map((i) => <Gem key={i} index={i} on={i < 5} />)}</span>
      <span className="wl-book"><IconBookmark on /></span>
    </div>
  );
  if (step === 2) return (
    <div className="wl-friends">
      {["spidey", "ironman", "cap"].map((k) => <Avatar key={k} k={k} size={64} />)}
    </div>
  );
  return <CommentsArt />;
}

/** Disegnino dei commenti: un commento di un'amica (bordo oro, cuore pieno) e uno di un'altra persona */
function CommentsArt() {
  const cards: [string, boolean][] = [["blackwidow", true], ["spidey", false]];
  return (
    <div className="wl-cm">
      {cards.map(([k, friend]) => (
        <div key={k} className={`wl-cm-card${friend ? " friend" : ""}`}>
          <Avatar k={k} size={34} />
          <span className="wl-cm-lines"><i /><i /></span>
          <span className={`wl-cm-heart${friend ? " on" : ""}`}><IconHeart on={friend} /></span>
        </div>
      ))}
    </div>
  );
}

export function Welcome() {
  const { t, lang } = useT();
  const { data } = useStore();
  const [step, setStep] = useState(0);
  const show = !data.profile?.introDone;
  const steps = STEPS[lang];
  const last = step === steps.length - 1;

  /**
   * Chiude e ricorda (nel profilo) che la guida è stata vista. La guida
   * racconta già le novità, quindi le segno come viste (niente popup dopo)
   */
  const close = () => { setProfile({ introDone: true, news: LATEST_NEWS }); setStep(0); };

  // tastiera: frecce per sfogliare, Esc per chiudere
  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setStep((s) => Math.min(s + 1, steps.length - 1));
      if (e.key === "ArrowLeft") setStep((s) => Math.max(s - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show, steps.length]);

  if (!show) return null;
  const s = steps[step];
  return (
    <div className="modal-back">
      <div className="modal panel wl" role="dialog" aria-modal="true" aria-labelledby="wl-title">
        <button className="wl-skip" onClick={close}>{t("wlSkip")}</button>
        <div className="wl-art"><Art step={step} /></div>
        <span className="eyebrow">{step + 1}/{steps.length}</span>
        <h2 id="wl-title">{s.h}</h2>
        <p>{s.p}</p>
        <div className="wl-foot">
          {/* pallini: dove sei, e cliccabili per saltare a una scheda */}
          <div className="wl-dots">
            {steps.map((_, i) => (
              <button key={i} className={i === step ? "on" : ""} onClick={() => setStep(i)} aria-label={`${i + 1}`} />
            ))}
          </div>
          <div className="wl-btns">
            {step > 0 && <button className="btn" onClick={() => setStep(step - 1)}>{t("wlBack")}</button>}
            <button className="btn primary" onClick={() => (last ? close() : setStep(step + 1))}>{t(last ? "wlStart" : "wlNext")}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Testi del popup dell'ultima novità (italiano e inglese) */
const NEWS = {
  it: { h: "Arrivano i commenti!", p: "Ora ogni titolo ha la sua scheda «Commenti», sotto il voto: leggi cosa ne pensa la community, metti mi piace e rispondi. I commenti dei tuoi amici sono in evidenza, e da un commento puoi mandare una richiesta di amicizia (le statistiche si vedono solo quando l'altra persona accetta). Per scrivere segna il titolo come visto: se non l'hai ancora visto i commenti restano sfocati." },
  en: { h: "Comments are here!", p: "Every title now has its own «Comments» tab, under your rating: read what the community thinks, like and reply. Your friends' comments stand out, and you can send a friend request from a comment (stats show only once the other person accepts). To write, mark the title as seen: if you haven't seen it yet, comments stay blurred." },
};

/**
 * Popup "Novità": una volta sola, a chi aveva già chiuso la guida prima
 * della novità (news nel profilo diverso da LATEST_NEWS). Si chiude con
 * «Ho capito», con Esc o cliccando fuori; lo ricorda il profilo.
 */
export function News() {
  const { t, lang } = useT();
  const { data } = useStore();
  const show = !!data.profile?.introDone && data.profile?.news !== LATEST_NEWS;
  const close = () => setProfile({ news: LATEST_NEWS });

  // Esc chiude
  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setProfile({ news: LATEST_NEWS }); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  if (!show) return null;
  const n = NEWS[lang];
  return (
    <div className="modal-back" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="modal panel wl" role="dialog" aria-modal="true" aria-labelledby="news-title">
        <div className="wl-art"><CommentsArt /></div>
        <span className="eyebrow news-tag">{t("newsTag")}</span>
        <h2 id="news-title">{n.h}</h2>
        <p>{n.p}</p>
        <div className="wl-foot news-foot">
          <button className="btn primary" onClick={close}>{t("newsOk")}</button>
        </div>
      </div>
    </div>
  );
}
