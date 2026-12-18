import { useState } from 'react';
import Casilla from './Casilla.jsx';
import './Calendario.css';

function diaDeHoy() {
  const fecha = new Date();
  if (fecha.getFullYear() > 2026) return 24;
  return fecha.getMonth() === 11 ? fecha.getDate() : 0;
}

export default function Calendario({ sorpresas }) {
  const hoy = diaDeHoy();
  const [abiertas, setAbiertas] = useState([]);
  const [actual, setActual] = useState(null);

  function abrir(dia) {
    if (!abiertas.includes(dia)) setAbiertas([...abiertas, dia]);
    setActual(dia);
  }

  const sorpresa = sorpresas.find((s) => s.dia === actual);

  return (
    <section className="calendario">
      <p className="info">
        {hoy === 0
          ? 'Todavía no se puede abrir ninguna casilla.'
          : `Ya puedes abrir hasta el día ${Math.min(hoy, 24)}.`}
      </p>
      <p className="contador">Abiertas: {abiertas.length} de 24</p>

      <div className="rejilla">
        {sorpresas.map((s) => (
          <Casilla
            key={s.dia}
            numero={s.dia}
            icono={s.icono}
            abierta={abiertas.includes(s.dia)}
            bloqueada={s.dia > hoy}
            onAbrir={abrir}
          />
        ))}
      </div>

      {sorpresa && (
        <div className="fondo" onClick={() => setActual(null)}>
          <div className="ventana" onClick={(e) => e.stopPropagation()}>
            <p className="dia">Día {sorpresa.dia}</p>
            <p className="gran-icono">{sorpresa.icono}</p>
            <h3>{sorpresa.tipo}</h3>
            <p>{sorpresa.texto}</p>
            <button onClick={() => setActual(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </section>
  );
}
