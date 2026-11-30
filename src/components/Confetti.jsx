import { useState } from "react";

const COLORS = ["var(--primary)", "var(--pink)", "var(--saffron)", "var(--jade)", "#ffffff"];

const createPieces = (count) =>
  Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 6 + Math.round(Math.random() * 3) * 2,
    color: COLORS[id % COLORS.length],
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 3,
    drift: Math.round((Math.random() * 2 - 1) * 120),
  }));

/** Lluvia de confeti pixelado. */
export default function Confetti({ count = 100 }) {
  const [pieces] = useState(() => createPieces(count));

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti__piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            "--drift": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
