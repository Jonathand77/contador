import { useState } from "react";

const LANTERN_COUNT = 16;

const createLanterns = () =>
  Array.from({ length: LANTERN_COUNT }, (_, id) => {
    const duration = 16 + Math.random() * 14;
    return {
      id,
      left: 3 + Math.random() * 94,
      size: 12 + Math.round(Math.random() * 14),
      duration,
      // Retraso negativo: al cargar ya hay linternas a distintas alturas
      delay: -Math.random() * duration,
      sway: 2.5 + Math.random() * 2,
    };
  });

/** Linternas de papel (khom loi) que suben al cielo, como en el festival Yi Peng. */
export default function Lanterns() {
  const [lanterns] = useState(createLanterns);

  return (
    <div className="lanterns" aria-hidden="true">
      {lanterns.map((l) => (
        <span
          key={l.id}
          className="lantern"
          style={{
            left: `${l.left}%`,
            "--size": `${l.size}px`,
            animationDuration: `${l.duration}s`,
            animationDelay: `${l.delay}s`,
          }}
        >
          <span className="lantern__body" style={{ animationDuration: `${l.sway}s` }} />
        </span>
      ))}
    </div>
  );
}
