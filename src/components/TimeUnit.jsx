/** Una casilla del contador (ej. "05 HORAS"). Cada dígito se anima al cambiar. */
export default function TimeUnit({ value, label }) {
  const digits = String(value).padStart(2, "0").split("");

  return (
    <div className="unit">
      <div className="unit__digits">
        {digits.map((digit, i) => (
          // La key cambia con el dígito → React lo vuelve a montar y se repite la animación
          <span key={`${i}-${digit}`} className="unit__digit">
            {digit}
          </span>
        ))}
      </div>
      <span className="unit__label">{label}</span>
    </div>
  );
}
