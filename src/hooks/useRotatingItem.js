import { useEffect, useState } from "react";

/** Devuelve un elemento de `items` que cambia cada `intervalMs`. */
export function useRotatingItem(items, intervalMs) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), intervalMs);
    return () => clearInterval(id);
  }, [items.length, intervalMs]);

  return { item: items[index], index };
}
