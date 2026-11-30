import { useState } from "react";

const STAR_COUNT = 70;

const createStars = () =>
  Array.from({ length: STAR_COUNT }, (_, id) => ({
    id,
    top: Math.random() * 75,
    left: Math.random() * 100,
    size: [2, 2, 3, 4][Math.floor(Math.random() * 4)],
    delay: Math.random() * 4,
    duration: 1.5 + Math.random() * 3,
  }));

/** Cielo nocturno: estrellas pixeladas que titilan, luna y una estrella fugaz. */
export default function Starfield() {
  const [stars] = useState(createStars);

  return (
    <div className="sky" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
      <span className="moon" />
      <span className="shooting-star" />
    </div>
  );
}
