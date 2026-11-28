const RUBROS = [
  'Pizzerías',
  'Ferreterías',
  'Pastelerías',
  'Bodegas',
  'Peluquerías',
  'Cafeterías',
  'Talleres',
  'Florerías',
  'Lavanderías',
  'Veterinarias',
]

// Franja que corre sola con los negocios que pueden publicar. La lista va dos veces para que el loop no se note.
// Se detiene al pasar el mouse; con "reducir movimiento" queda quieta.
export default function RubrosMarquee() {
  const items = [...RUBROS, ...RUBROS]
  return (
    <div className="overflow-hidden border-y border-night bg-night py-4 text-white" aria-label="Negocios que ya pueden publicar">
      <ul className="marquee flex w-max items-center gap-8 hover:[animation-play-state:paused]">
        {items.map((rubro, i) => (
          <li key={i} aria-hidden={i >= RUBROS.length} className="flex items-center gap-8 text-lg font-medium tracking-[-0.02em] sm:text-2xl">
            <span>{rubro}</span>
            {/* Destello de píxel, como los de Cuyi */}
            <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-lime" />
          </li>
        ))}
      </ul>
    </div>
  )
}
