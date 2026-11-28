import { useEffect, useId, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import Cuyi from '../brand/Cuyi'
import Button from '../ui/Button'
import { chatService } from '../../services/chatService'
import { contractService } from '../../services/contractService'
import { errorMessage } from '../../utils/errorMessage'
import { translationError } from './translationError'

const POLL_MS = 5000
const TIME = new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit' })
const DAY = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short' })

function when(value) {
  const date = new Date(value)
  const today = new Date().toDateString() === date.toDateString()
  return today ? TIME.format(date) : `${DAY.format(date)} · ${TIME.format(date)}`
}

// «Cuyi te lo explica» debajo de un mensaje recibido: usa la traductora (al cliente le explica lo técnico; al
// estudiante le convierte el pedido en tareas). Se pide solo al tocarlo.
function Explain({ contractId, text, isClient }) {
  const [state, setState] = useState({ open: false, loading: false, data: null, error: null })

  const load = () => {
    setState({ open: true, loading: true, data: null, error: null })
    contractService
      .translate(contractId, { direction: isClient ? 'FOR_CLIENT' : 'FOR_STUDENT', text })
      .then((data) => setState({ open: true, loading: false, data: data.result, error: null }))
      .catch((err) => setState({ open: true, loading: false, data: null, error: translationError(err) }))
  }

  if (!state.open) {
    return (
      <button type="button" onClick={load} className="mt-1 text-[11px] font-semibold text-escrow underline underline-offset-2">
        ✨ Cuyi te lo explica
      </button>
    )
  }
  const items = state.data ? [...(state.data.tareas ?? []), ...(state.data.falta ?? []), ...(state.data.revisaEsto ?? [])] : []
  return (
    <div className="mt-1.5 max-w-full rounded-xl bg-lime/30 px-3 py-2 text-xs leading-relaxed" aria-live="polite">
      {state.loading && <span className="text-muted">Cuyi está leyendo el mensaje…</span>}
      {state.error && <span className="text-muted">{state.error}</span>}
      {state.data && (
        <>
          <p>{state.data.enSimple}</p>
          {items.length > 0 && (
            <ul className="mt-1 grid gap-0.5">
              {items.slice(0, 4).map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}

Explain.propTypes = {
  contractId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  text: PropTypes.string.isRequired,
  isClient: PropTypes.bool,
}

// Chat del contrato: el cliente y el estudiante conversan dentro de DEVUTEC (dudas a mitad de una etapa, avisos).
// Se actualiza solo cada 5 segundos mientras la pestaña está a la vista. Los celulares, correos y pagos por fuera
// los bloquea el backend y el motivo se muestra aquí.
export default function ChatCard({ contractId, otherName, isClient, closed }) {
  const id = useId()
  const [messages, setMessages] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)
  const listRef = useRef(null)
  const lastId = messages.length ? messages[messages.length - 1].id : null
  // El último id lo lee el intervalo (que no se vuelve a crear con cada mensaje)
  const lastIdRef = useRef(null)
  useEffect(() => {
    lastIdRef.current = lastId
  }, [lastId])
  const otherFirst = otherName?.split(' ')[0] ?? (isClient ? 'el estudiante' : 'el cliente')

  useEffect(() => {
    let active = true
    const merge = (incoming) =>
      setMessages((prev) => {
        const known = new Set(prev.map((message) => message.id))
        const fresh = incoming.filter((message) => !known.has(message.id))
        return fresh.length ? [...prev, ...fresh] : prev
      })
    chatService
      .list(contractId)
      .then((data) => {
        if (!active) return
        setMessages(data)
        setLoaded(true)
      })
      .catch(() => active && setLoaded(true))
    const timer = setInterval(() => {
      if (document.hidden) return
      chatService
        .list(contractId, lastIdRef.current)
        .then((data) => active && merge(data))
        .catch(() => {})
    }, POLL_MS)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [contractId])

  // Al llegar mensajes nuevos, baja al último
  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages.length])

  const send = async (event) => {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    setSending(true)
    setError(null)
    try {
      const message = await chatService.send(contractId, value)
      setMessages((prev) => (prev.some((item) => item.id === message.id) ? prev : [...prev, message]))
      setText('')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setSending(false)
    }
  }

  return (
    <article className="rounded-2xl border border-line bg-surface p-6 sm:p-[30px]">
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime">
          <Cuyi anim="saluda" px={2} />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-[0.13em] text-escrow">MENSAJES</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Conversa con {otherFirst}</h2>
          <p className="mt-1 text-xs text-muted">
            Para dudas a mitad de una etapa. Todo queda aquí y tu pago sigue protegido: no se comparten celulares ni pagos
            por fuera.
          </p>
        </div>
      </div>

      <div
        ref={listRef}
        className="mt-5 flex max-h-[360px] min-h-[120px] flex-col gap-2.5 overflow-y-auto rounded-xl bg-paper p-3"
        role="log"
        aria-live="polite"
        aria-label={`Mensajes con ${otherFirst}`}
      >
        {!loaded && <p className="m-auto text-xs text-muted">Cargando mensajes…</p>}
        {loaded && messages.length === 0 && (
          <p className="m-auto max-w-xs text-center text-xs text-muted">
            Todavía no hay mensajes. Escríbele a {otherFirst} si tienes una duda sobre el proyecto.
          </p>
        )}
        {messages.map((message) => (
          <div key={message.id} className={`flex max-w-[85%] flex-col ${message.mine ? 'items-end self-end' : 'items-start self-start'}`}>
            <p
              className={`whitespace-pre-line break-words rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                message.mine ? 'rounded-br-md bg-escrow text-white' : 'rounded-bl-md border border-line bg-surface'
              }`}
            >
              {message.text}
            </p>
            <span className="mt-0.5 text-[10px] text-muted">
              {message.mine ? 'Tú' : message.senderName?.split(' ')[0]} · {when(message.createdAt)}
              {message.mine && (message.read ? ' · ✓✓ Leído' : ' · ✓ Enviado')}
            </span>
            {!message.mine && <Explain contractId={contractId} text={message.text} isClient={isClient} />}
          </div>
        ))}
      </div>

      {closed ? (
        <p className="mt-3 text-xs text-muted">Este contrato se cerró: el chat queda solo para leer.</p>
      ) : (
        <form onSubmit={send} className="mt-3 flex gap-2">
          <label htmlFor={`${id}-text`} className="sr-only">
            Mensaje para {otherFirst}
          </label>
          <textarea
            id={`${id}-text`}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              // Enter envía; Shift + Enter hace un salto de línea
              if (event.key === 'Enter' && !event.shiftKey) send(event)
            }}
            rows={1}
            maxLength={1000}
            placeholder={`Escribe a ${otherFirst}…`}
            className="min-h-11 flex-1 resize-none rounded-xl border border-gray-300 bg-surface px-3.5 py-2.5 text-sm"
          />
          <Button type="submit" variant="lime" loading={sending} disabled={!text.trim()}>
            Enviar
          </Button>
        </form>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs text-error">
          {error}
        </p>
      )}
    </article>
  )
}

ChatCard.propTypes = {
  contractId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  otherName: PropTypes.string,
  isClient: PropTypes.bool,
  closed: PropTypes.bool,
}
