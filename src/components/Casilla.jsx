export default function Casilla({ numero, icono, abierta, bloqueada, onAbrir }) {
  let clase = 'casilla';
  if (abierta) clase += ' abierta';
  if (bloqueada) clase += ' bloqueada';

  return (
    <button
      className={clase}
      disabled={bloqueada}
      onClick={() => onAbrir(numero)}
      aria-label={`Casilla ${numero}`}
    >
      <span className="numero">{numero}</span>
      <span className="icono">{bloqueada ? '🔒' : abierta ? icono : '🎁'}</span>
    </button>
  );
}
