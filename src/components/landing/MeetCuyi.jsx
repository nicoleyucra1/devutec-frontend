import { useEffect, useState } from 'react'
import Cuyi from '../brand/Cuyi'
import ButtonLink from '../projects/ButtonLink'
import { useInView } from '../../hooks/useInView'
import { prefersReducedMotion } from '../../utils/motion'
import PropTypes from 'prop-types'

const shell = 'mx-auto w-full max-w-[1200px] px-6'

// Guion de la conversación de ejemplo: cada paso aparece después de "ms" milisegundos del anterior.
// typing muestra los tres puntitos de Cuyi escribiendo antes de su mensaje.
const SCRIPT = [
  { ms: 500, typing: false, show: 1 },
  { ms: 900, typing: true, show: 1 },
  { ms: 1500, typing: false, show: 2 },
  { ms: 1300, typing: true, show: 2 },
  { ms: 1600, typing: false, show: 3 },
]
const FINAL = { typing: false, show: 3 }

const MESSAGES = [
  { from: 'cliente', text: 'Tengo una pastelería en Surco y quiero vender mis tortas por internet.' },
  { from: 'cuyi', text: '¡Qué rico! ¿Quieres que tus clientes pidan por la web o solo que vean el catálogo y te escriban?' },
  { from: 'cuyi', text: 'Listo, ya armé tu proyecto. Revísalo y lo publicamos:' },
]

// Avanza el guion una sola vez cuando la tarjeta entra en pantalla. Con "reducir movimiento" se muestra completo.
function useScript(start) {
  const [step, setStep] = useState(() => (prefersReducedMotion() ? FINAL : { typing: false, show: 0 }))
  const [round, setRound] = useState(0)

  useEffect(() => {
    if (!start || prefersReducedMotion()) return undefined
    const timers = []
    let wait = 0
    for (const item of SCRIPT) {
      wait += item.ms
      timers.push(setTimeout(() => setStep({ typing: item.typing, show: item.show }), wait))
    }
    return () => timers.forEach(clearTimeout)
  }, [start, round])

  // "Ver de nuevo": se vacía el chat y el efecto vuelve a correr el guion
  const replay = () => {
    setStep({ typing: false, show: 0 })
    setRound((r) => r + 1)
  }
  return [step, replay]
}

function Bubble({ from, children }) {
  const mine = from === 'cliente'
  return (
    <li className={`chat-msg-in flex items-end gap-2 ${mine ? 'justify-end' : ''}`}>
      {!mine && (
        <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-lime">
          <Cuyi anim="saluda" px={1.5} />
        </span>
      )}
      <p
        className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
          mine ? 'rounded-br-md bg-ink text-on-ink' : 'rounded-bl-md border border-line bg-paper'
        }`}
      >
        {children}
      </p>
    </li>
  )
}

function ProjectDraft() {
  return (
    <li className="chat-msg-in ml-10 rounded-2xl border-2 border-lime bg-surface p-4 shadow-[0_14px_30px_rgba(14,14,12,0.08)]">
      <p className="text-[10px] font-semibold tracking-[0.13em] text-escrow">BORRADOR DE CUYI</p>
      <p className="mt-1 text-base font-semibold tracking-[-0.02em]">Tienda web para pastelería</p>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
        <div>
          <dt className="text-muted">Presupuesto sugerido</dt>
          <dd className="font-semibold tabular-nums">S/ 700 – 900</dd>
        </div>
        <div>
          <dt className="text-muted">Plazo</dt>
          <dd className="font-semibold">3 semanas</dd>
        </div>
      </dl>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {['Catálogo', 'Pedidos por WhatsApp', 'Diseño web'].map((tag) => (
          <span key={tag} className="rounded-md bg-soft px-2 py-1 text-[10px]">
            {tag}
          </span>
        ))}
      </div>
    </li>
  )
}

// Sección "Conoce a Cuyi": Cuyi grande con destellos, y un chat de ejemplo que se escribe solo al llegar a él,
// terminando en el borrador del proyecto que Cuyi arma.
export default function MeetCuyi() {
  const [ref, inView] = useInView({ threshold: 0.45 })
  const [step, replay] = useScript(inView)
  const done = step.show === 3 && !step.typing
  const mood = done ? 'celebra' : step.typing ? 'escribe' : 'saluda'

  return (
    <section id="cuyi" className="scroll-mt-[72px] overflow-hidden bg-lime py-[75px] text-night lg:py-[105px]">
      <div className={`${shell} grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-24`}>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.13em]">CONOCE A CUYI</p>
          <h2 className="mb-[25px] mt-5 text-[38px] font-semibold leading-[1.02] tracking-[-0.04em] lg:text-[52px]">
            Tu proyecto, armado en una conversación. <em className="block text-[#1f6f4a]">Sin tecnicismos.</em>
          </h2>
          <p className="mb-8 max-w-[470px] text-base leading-[1.65] text-[#2b2a26]">
            Cuyi es el asistente de DEVUTEC. Le cuentas tu negocio con tus palabras y él te propone el título, el
            presupuesto, el plazo y lo que necesitas. Tú solo revisas y publicas.
          </p>

          <div className="flex items-center gap-6">
            {/* Cuyi grande sobre un cuadro claro con sombra dura, con destellos de píxel alrededor.
                El fondo es fijo (no bg-surface) porque la sección es lima también en modo oscuro */}
            <div className="relative isolate">
              {['-left-3 top-2', 'right-[-14px] top-[-10px]', 'bottom-[-8px] right-4'].map((pos, i) => (
                <span
                  key={pos}
                  aria-hidden="true"
                  className={`cuyi-spark absolute ${pos} h-3.5 w-3.5 bg-night`}
                  style={{ animationDelay: `${i * 0.5}s` }}
                />
              ))}
              <div className="cuyi-float grid h-[148px] w-[148px] place-items-center rounded-[28px] border-2 border-[#0e0e0c] bg-[#fffdf7] shadow-[7px_7px_0_#0e0e0c]">
                <Cuyi anim={mood} px={7} />
              </div>
            </div>
            {/* Siempre oscuro sobre la lima, también en modo oscuro (donde el primario se vuelve claro) */}
            <ButtonLink to="/register?rol=CLIENT" className="!bg-[#0e0e0c] !text-white">
              Hablar con Cuyi
            </ButtonLink>
          </div>
        </div>

        {/* Chat de ejemplo: altura fija para que la página no salte mientras aparecen los mensajes */}
        <div ref={ref} className="rounded-[22px] border border-night/10 bg-surface p-4 text-ink shadow-[0_30px_70px_rgba(14,14,12,0.18)] sm:p-6">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-lime">
              <Cuyi anim={mood} px={2} />
            </span>
            <span className="flex flex-col">
              <strong className="text-sm font-semibold">Cuyi</strong>
              <small aria-live="polite" className="text-[11px] text-escrow">
                {step.typing ? 'escribiendo…' : 'en línea'}
              </small>
            </span>
            {done && (
              <button
                type="button"
                onClick={replay}
                className="ml-auto rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-muted transition hover:bg-soft hover:text-ink"
              >
                Ver de nuevo
              </button>
            )}
          </div>

          <ul className="flex min-h-[390px] flex-col gap-3 pt-5 sm:min-h-[370px]">
            {MESSAGES.slice(0, step.show).map((msg) => (
              <Bubble key={msg.text} from={msg.from}>
                {msg.text}
              </Bubble>
            ))}
            {done && <ProjectDraft />}
            {step.typing && (
              <li className="chat-msg-in ml-10 flex w-fit gap-1 rounded-2xl rounded-bl-md border border-line bg-paper px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="chat-dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}

Bubble.propTypes = {
  from: PropTypes.oneOf(['cliente', 'cuyi']).isRequired,
  children: PropTypes.node,
}
