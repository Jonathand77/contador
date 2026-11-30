import { Fragment } from "react";
import TimeUnit from "./TimeUnit";
import { LOADING_MESSAGES } from "../config";
import { useRotatingItem } from "../hooks/useRotatingItem";

const unlockFormatter = new Intl.DateTimeFormat("es", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export default function CountdownScreen({ target, time }) {
  const { item: message, index } = useRotatingItem(LOADING_MESSAGES, 3500);

  const units = [
    { label: "DÍAS", value: time.days },
    { label: "HORAS", value: time.hours },
    { label: "MIN", value: time.minutes },
    { label: "SEG", value: time.seconds },
  ];

  return (
    <section className="hud hud--countdown">
      <p className="eyebrow">✦ NIVEL ESPECIAL: CUMPLEAÑOS ✦</p>

      <h1 className="title">
        <span className="title__flag" aria-hidden="true">🪷</span>
        <span className="title__text">GAME COUNTDOWN</span>
        <span className="title__flag title__flag--right" aria-hidden="true">🐘</span>
      </h1>
      <p className="thai thai--subtitle" lang="th">
        นับถอยหลัง <span aria-hidden="true">·</span> <span lang="es">cuenta regresiva</span>
      </p>

      <div
        className="timer"
        role="timer"
        aria-label={`Faltan ${time.days} días, ${time.hours} horas, ${time.minutes} minutos y ${time.seconds} segundos`}
      >
        {units.map((unit, i) => (
          <Fragment key={unit.label}>
            {i > 0 && (
              <span className="timer__sep" aria-hidden="true">
                :
              </span>
            )}
            <TimeUnit {...unit} />
          </Fragment>
        ))}
      </div>

      <p className="ticker" aria-hidden="true">
        <span className="ticker__prompt">&gt;</span>
        <span key={index} className="ticker__text">
          {message}
        </span>
        <span className="ticker__cursor">█</span>
      </p>

      <p className="unlock">SE DESBLOQUEA: {unlockFormatter.format(target)}</p>
    </section>
  );
}
