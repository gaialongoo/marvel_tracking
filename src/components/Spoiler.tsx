// Spoiler: testo sfocato finché non lo sblocchi (trama completa, scene dopo
// i titoli, commenti di chi non ha ancora visto il titolo)
import { useState } from "react";
import { useT } from "../i18n";
import { IconLock } from "./Icons";

export function Spoiler({ children }: { children: React.ReactNode }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className={`spoiler${open ? "" : " locked"}`}>
      {children}
      <button className="unlock" onClick={() => setOpen(true)}><IconLock /> {t("unlock")}</button>
    </div>
  );
}
