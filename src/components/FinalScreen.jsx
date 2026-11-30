import Confetti from "./Confetti";
import WaveText from "./WaveText";
import { BIRTHDAY_NAME, BIRTHDAY_NAME_THAI, TREASURE_URL } from "../config";

export default function FinalScreen() {
  return (
    <>
      <div className="flash" aria-hidden="true" />
      <Confetti />

      <section className="hud hud--final">
        <div className="chest" aria-hidden="true">
          <span className="chest__rays" />
          <span className="chest__icon">🎁</span>
        </div>

        <p className="eyebrow">✦ NIVEL DESBLOQUEADO ✦</p>
        <WaveText text="¡ES HORA, CUMPLEAÑERA!" className="title title--final" />
        <p className="thai thai--final" lang="th">
          สุขสันต์วันเกิด {BIRTHDAY_NAME_THAI}
        </p>
        <p className="final__subtitle">
          ¡Feliz cumpleaños, <span className="final__name">{BIRTHDAY_NAME}</span>! Tu sorpresa te
          espera...
        </p>

        <a href={TREASURE_URL} className="pixel-button">
          ENTRAR <span aria-hidden="true">🪷</span>
        </a>
      </section>
    </>
  );
}
