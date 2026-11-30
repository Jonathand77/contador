import { useState } from "react";
import Starfield from "./components/Starfield";
import Lanterns from "./components/Lanterns";
import River from "./components/River";
import CountdownScreen from "./components/CountdownScreen";
import FinalScreen from "./components/FinalScreen";
import { TARGET_DATE } from "./config";
import { useCountdown } from "./hooks/useCountdown";
import "./CountdownPage.css";

/**
 * Fecha objetivo. Para probar el final sin esperar, abre la página con
 * `?demo=10` y el contador terminará en 10 segundos.
 */
function getTarget() {
  const demoSeconds = Number(new URLSearchParams(window.location.search).get("demo"));
  if (demoSeconds > 0) return Date.now() + demoSeconds * 1000;
  return new Date(TARGET_DATE).getTime();
}

export default function CountdownPage() {
  const [target] = useState(getTarget);
  const time = useCountdown(target);

  const mood = time.isFinished
    ? "is-finished"
    : time.totalSeconds <= 10
      ? "is-final-seconds"
      : time.totalSeconds <= 60
        ? "is-urgent"
        : "";

  return (
    <main className={`scene ${mood}`}>
      <Starfield />
      <Lanterns />
      <River />
      {time.isFinished ? <FinalScreen /> : <CountdownScreen target={target} time={time} />}
      <div className="crt" aria-hidden="true" />
    </main>
  );
}
