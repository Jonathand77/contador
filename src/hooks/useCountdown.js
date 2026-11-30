import { useEffect, useState } from "react";

const SECOND = 1000;

/** Segundos que faltan (redondeado hacia arriba para llegar a 0 justo en la hora). */
const secondsUntil = (target) => Math.max(0, Math.ceil((target - Date.now()) / SECOND));

/**
 * Cuenta regresiva hasta `target` (timestamp en ms).
 * Revisa el reloj 4 veces por segundo para no saltarse segundos,
 * pero solo vuelve a renderizar cuando el segundo cambia.
 */
export function useCountdown(target) {
  const [totalSeconds, setTotalSeconds] = useState(() => secondsUntil(target));

  useEffect(() => {
    if (secondsUntil(target) === 0) return undefined;

    const id = setInterval(() => {
      const next = secondsUntil(target);
      setTotalSeconds(next);
      if (next === 0) clearInterval(id);
    }, SECOND / 4);

    return () => clearInterval(id);
  }, [target]);

  return {
    totalSeconds,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isFinished: totalSeconds === 0,
  };
}
