/**
 * Texto cuyas letras saltan en ola, una tras otra.
 * Agrupa por palabras para que el salto de línea nunca corte una palabra.
 */
export default function WaveText({ text, as: Tag = "h1", className = "" }) {
  let charIndex = 0;

  return (
    <Tag className={`wave-text ${className}`} aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} className="wave-text__word" aria-hidden="true">
          {Array.from(word).map((char) => {
            const i = charIndex++;
            return (
              <span key={i} className="wave-text__char" style={{ "--i": i }}>
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
