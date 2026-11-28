import { useId } from 'react'
import { flushSync } from 'react-dom'
import PropTypes from 'prop-types'
import { useTheme } from '../../hooks/useTheme'
import { prefersReducedMotion } from '../../utils/motion'

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315]
// Estrellitas que aparecen alrededor de la luna: posición, tamaño y retraso del titileo
const STARS = [
  { x: 19.5, y: 6.5, r: 1.1, delay: '0ms' },
  { x: 22, y: 12, r: 0.7, delay: '450ms' },
  { x: 16, y: 3.5, r: 0.6, delay: '900ms' },
]
const EASE = 'cubic-bezier(0.34, 1.4, 0.64, 1)'

// Botón de sol y luna para cambiar entre modo claro y oscuro.
// - El sol (ámbar) recoge sus rayos girando y una sombra lo «muerde» hasta dejar una luna (lima) con estrellitas.
// - El tema nuevo se expande como un círculo desde el botón (View Transitions). Si el navegador no lo soporta o la
//   persona pidió «reducir movimiento», cambia directo.
// - Elige claro u oscuro a mano; «Sistema» sigue en Mi cuenta.
export default function ThemeToggle({ className = '' }) {
  const { scheme, setPreference } = useTheme()
  // La barra dibuja dos botones (escritorio y celular): cada uno necesita su propia máscara
  const maskId = `tema-luna-${useId().replace(/:/g, '')}`
  const dark = scheme === 'dark'
  const next = dark ? 'light' : 'dark'
  const label = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'

  const toggle = (event) => {
    const apply = () => {
      // Se pone en <html> aquí mismo para que la captura del tema nuevo ya tenga los colores correctos
      document.documentElement.dataset.theme = next
      setPreference(next)
    }
    if (!document.startViewTransition || prefersReducedMotion()) {
      apply()
      return
    }
    // Centro del círculo: donde se tocó o, con el teclado, el centro del botón
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX || rect.left + rect.width / 2
    const y = event.clientY || rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = document.startViewTransition(() => flushSync(apply))
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {})
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`group relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-progress ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        aria-hidden="true"
        className="overflow-visible transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
        style={{ transform: dark ? 'rotate(40deg)' : 'rotate(0deg)', transitionTimingFunction: EASE }}
      >
        <defs>
          {/* La sombra que «muerde» el sol: fuera del círculo en claro, encima en oscuro */}
          <mask id={maskId}>
            <rect x="0" y="0" width="24" height="24" fill="white" />
            <circle
              r="9"
              cx={dark ? 17 : 31}
              cy={dark ? 7 : -7}
              fill="black"
              className="transition-all duration-500 motion-reduce:transition-none"
              style={{ cx: dark ? 17 : 31, cy: dark ? 7 : -7, transitionTimingFunction: EASE }}
            />
          </mask>
        </defs>

        {/* Rayos del sol: giran y se recogen hacia el centro al pasar a oscuro */}
        <g
          className="origin-center transition-all duration-500 motion-reduce:transition-none"
          style={{
            transform: dark ? 'rotate(90deg) scale(0.4)' : 'rotate(0deg) scale(1)',
            opacity: dark ? 0 : 1,
            transformOrigin: '12px 12px',
            transitionTimingFunction: EASE,
          }}
        >
          {RAYS.map((angle) => (
            <line
              key={angle}
              x1="12"
              y1="1.8"
              x2="12"
              y2="4.2"
              stroke="#f2b33d"
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${angle} 12 12)`}
            />
          ))}
        </g>

        {/* El cuerpo: sol ámbar que crece y se vuelve luna lima */}
        <circle
          cx="12"
          cy="12"
          r={dark ? 9 : 5.2}
          fill={dark ? '#d7f25c' : '#f2b33d'}
          mask={`url(#${maskId})`}
          className="transition-all duration-500 motion-reduce:transition-none"
          style={{ r: dark ? 9 : 5.2, fill: dark ? '#d7f25c' : '#f2b33d', transitionTimingFunction: EASE }}
        />

        {/* Estrellitas: aparecen con la luna y titilan */}
        {STARS.map((star) => (
          <circle
            key={`${star.x}-${star.y}`}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill="#d7f25c"
            className={dark ? 'tema-estrella' : ''}
            style={{
              opacity: dark ? 1 : 0,
              transform: dark ? 'scale(1)' : 'scale(0)',
              transformOrigin: `${star.x}px ${star.y}px`,
              transition: `opacity 300ms ease ${dark ? '250ms' : '0ms'}, transform 400ms ${EASE} ${dark ? '250ms' : '0ms'}`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </svg>
    </button>
  )
}

ThemeToggle.propTypes = {
  className: PropTypes.string,
}
