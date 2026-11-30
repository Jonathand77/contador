const SILHOUETTE = "#1c0b30";
const GOLD = "#ffcc4d";

/** Templo tailandés (wat) en pixel art con palmeras: cada <rect> es un pixel. */
function Temple() {
  return (
    <svg className="temple" viewBox="0 0 64 32" shapeRendering="crispEdges">
      <g fill={SILHOUETTE}>
        {/* Palmera izquierda */}
        <rect x="3" y="16" width="1" height="16" />
        <rect x="0" y="14" width="3" height="1" />
        <rect x="4" y="14" width="3" height="1" />
        <rect x="1" y="13" width="5" height="1" />
        <rect x="3" y="12" width="1" height="1" />
        {/* Palmera derecha */}
        <rect x="60" y="18" width="1" height="14" />
        <rect x="57" y="16" width="3" height="1" />
        <rect x="61" y="16" width="3" height="1" />
        <rect x="58" y="15" width="5" height="1" />
        <rect x="60" y="14" width="1" height="1" />

        {/* Pabellón izquierdo con techos escalonados */}
        <rect x="10" y="24" width="14" height="8" />
        <rect x="8" y="22" width="18" height="2" />
        <rect x="11" y="20" width="12" height="2" />
        <rect x="14" y="18" width="6" height="2" />
        <rect x="7" y="21" width="1" height="1" />
        <rect x="26" y="21" width="1" height="1" />

        {/* Pabellón derecho */}
        <rect x="40" y="24" width="14" height="8" />
        <rect x="38" y="22" width="18" height="2" />
        <rect x="41" y="20" width="12" height="2" />
        <rect x="44" y="18" width="6" height="2" />
        <rect x="37" y="21" width="1" height="1" />
        <rect x="56" y="21" width="1" height="1" />

        {/* Chedi (torre) central */}
        <rect x="26" y="24" width="12" height="8" />
        <rect x="28" y="18" width="8" height="6" />
        <rect x="29" y="13" width="6" height="5" />
        <rect x="30" y="8" width="4" height="5" />
        <rect x="31" y="3" width="2" height="5" />
        <rect x="31" y="0" width="1" height="3" />
      </g>

      {/* Detalles dorados que brillan */}
      <g fill={GOLD} className="temple__lights">
        <rect x="31" y="0" width="1" height="1" />
        <rect x="28" y="18" width="8" height="1" />
        <rect x="26" y="24" width="12" height="1" />
        <rect x="31" y="27" width="2" height="5" />
        <rect x="14" y="27" width="1" height="2" />
        <rect x="19" y="27" width="1" height="2" />
        <rect x="44" y="27" width="1" height="2" />
        <rect x="49" y="27" width="1" height="2" />
        <rect x="7" y="21" width="1" height="1" />
        <rect x="26" y="21" width="1" height="1" />
        <rect x="37" y="21" width="1" height="1" />
        <rect x="56" y="21" width="1" height="1" />
      </g>
    </svg>
  );
}

/** Krathong: ofrenda de hoja de plátano con flor de loto y vela que flota en el río. */
function Krathong() {
  return (
    <svg className="krathong__svg" viewBox="0 0 12 10" shapeRendering="crispEdges">
      <rect className="krathong__flame" x="6" y="0" width="1" height="1" fill="#ffe08a" />
      <rect x="6" y="1" width="1" height="3" fill="#fff3d6" />
      <rect x="4" y="4" width="4" height="3" fill="#ff8fc1" />
      <rect x="5" y="3" width="2" height="1" fill="#ffb3d6" />
      <rect x="2" y="5" width="2" height="2" fill="#ff6fae" />
      <rect x="8" y="5" width="2" height="2" fill="#ff6fae" />
      <rect x="1" y="7" width="10" height="2" fill="#2fa36b" />
      <rect x="2" y="9" width="8" height="1" fill="#1d6e47" />
    </svg>
  );
}

const KRATHONGS = [
  { duration: 38, delay: 0 },
  { duration: 52, delay: -20 },
  { duration: 44, delay: -34 },
];

/** Río nocturno con el templo al fondo y krathongs flotando. */
export default function River() {
  return (
    <div className="river" aria-hidden="true">
      <Temple />
      <div className="river__layer river__layer--back" />
      {KRATHONGS.map((k, i) => (
        <div
          key={i}
          className="krathong"
          style={{ animationDuration: `${k.duration}s`, animationDelay: `${k.delay}s` }}
        >
          <Krathong />
        </div>
      ))}
      <div className="river__layer river__layer--front" />
    </div>
  );
}
