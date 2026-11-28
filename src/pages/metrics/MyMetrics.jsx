import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import Cuyi from '../../components/brand/Cuyi'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import EmptyState from '../../components/ui/EmptyState'
import ErrorState from '../../components/ui/ErrorState'
import LoadingNotice from '../../components/ui/LoadingNotice'
import { useAsync } from '../../hooks/useAsync'
import { contractService } from '../../services/contractService'
import { metricsService } from '../../services/metricsService'
import { formatBudget, formatDate } from '../../utils/format'

// Estado de la membresía de una web: prueba gratis, plan pagado, bloqueada o esperando el primer dato
function planLabel(data) {
  const access = data.access
  if (!data.enabled) return { text: data.requested ? 'Pediste métricas: falta activarlas' : 'Sin activar', tone: 'bg-paper text-muted' }
  if (access?.plan === 'PRO') return { text: `Pro · ${formatBudget(access.proPrice)} al mes`, tone: 'bg-escrow-light text-escrow' }
  if (access?.plan === 'BASIC') return { text: `Básico · ${formatBudget(access.basicPrice)} al mes`, tone: 'bg-escrow-light text-escrow' }
  if (access?.locked) return { text: 'Prueba gratis terminada: elige un plan', tone: 'bg-pending-light text-pending' }
  if (access?.trialActive && access.trialEndsAt) return { text: `Gratis hasta el ${formatDate(access.trialEndsAt)}`, tone: 'bg-escrow-light text-escrow' }
  return { text: 'Los 3 meses gratis empiezan con la primera visita real', tone: 'bg-paper text-muted' }
}

// Orden: primero las webs con plan pagado, después las que están en prueba gratis, las bloqueadas y al final
// las que todavía no envían datos o falta activar
function rank(data) {
  const plan = data.access?.plan
  if (data.enabled && (plan === 'PRO' || plan === 'BASIC')) return 0
  if (data.enabled && data.integrated && !data.access?.locked) return 1
  if (data.enabled && data.access?.locked) return 2
  if (data.enabled) return 3
  return 4
}

function SiteCard({ contract, data }) {
  const label = planLabel(data)
  const summary = data.summary
  const paid = rank(data) === 0
  const host = data.allowedOrigin?.replace(/^https?:\/\//, '')
  return (
    <li
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[20px] border bg-surface shadow-[0_14px_40px_rgba(14,14,12,0.05)] transition duration-300 ease-[var(--ease-brand)] hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(14,14,12,0.1)] ${
        paid ? 'border-escrow' : 'border-line'
      }`}
    >
      {/* Franja de color: verde con plan pagado, lima en prueba, gris si todavía no hay datos */}
      <span aria-hidden="true" className={`h-1.5 w-full ${paid ? 'bg-escrow' : data.integrated ? 'bg-lime' : 'bg-line'}`} />
      <div className="flex flex-1 flex-col gap-5 p-5">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-base font-semibold ${paid ? 'bg-escrow text-white' : 'bg-soft text-ink'}`}
          >
            {(contract.projectTitle ?? '?').trim().charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="flex min-w-0 items-center gap-1.5 text-base font-semibold leading-snug" title={contract.projectTitle}>
              <span className="truncate">{contract.projectTitle}</span>
              {paid && (
                <span aria-label="Plan activo" title="Plan activo" className="shrink-0 text-[13px] text-escrow">
                  ★
                </span>
              )}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-muted">
              {data.integrated && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-escrow" />}
              {host ?? 'La web todavía no envía datos reales'}
            </p>
          </div>
        </div>

        <span className={`inline-flex w-fit rounded-full px-2.5 py-1 text-[11px] font-semibold ${label.tone}`}>{label.text}</span>

        {summary ? (
          <dl className="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line">
            {[
              ['Visitas', summary.visits],
              ['Contactos', summary.contacts],
              ['Pedidos', summary.orders + summary.reservations],
            ].map(([name, value]) => (
              <div key={name} className="flex flex-col-reverse items-center gap-0.5 px-2 py-3">
                <dt className="text-[10px] tracking-[0.04em] text-muted">{name}</dt>
                <dd className="text-2xl font-semibold tabular-nums tracking-[-0.03em]">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          data.enabled && (
            <p className="rounded-xl bg-pending-light px-3 py-2.5 text-xs text-pending">El panel está bloqueado hasta que elijas un plan.</p>
          )
        )}

        <Link
          to={`/contracts/${contract.id}/metricas`}
          className="mt-auto inline-flex min-h-11 items-center justify-between rounded-xl bg-ink px-4 text-sm font-semibold text-on-ink transition hover:bg-[#292925] dark:hover:bg-[#dedbd3]"
        >
          {data.enabled ? 'Ver panel' : 'Activar métricas'}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </li>
  )
}

SiteCard.propTypes = {
  contract: PropTypes.shape({ id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired, projectTitle: PropTypes.string }).isRequired,
  data: PropTypes.shape({
    enabled: PropTypes.bool,
    requested: PropTypes.bool,
    allowedOrigin: PropTypes.string,
    integrated: PropTypes.bool,
    access: PropTypes.object,
    summary: PropTypes.object,
  }).isRequired,
}

// Resumen de todas las webs juntas, con Cuyi contando cómo les va. Mientras carga, muestra guiones.
function Totals({ sites }) {
  const list = sites ?? []
  const sum = (pick) => list.reduce((total, { data }) => total + (data.summary ? pick(data.summary) : 0), 0)
  const visits = sum((s) => s.visits)
  const contacts = sum((s) => s.contacts)
  const orders = sum((s) => s.orders + s.reservations)
  const ready = sites !== null && sites !== undefined
  const message = !ready
    ? 'Estoy juntando los números de tus webs…'
    : contacts > 0
      ? `¡Bien! Tus webs ya te trajeron ${contacts} ${contacts === 1 ? 'contacto' : 'contactos'} en los últimos 30 días.`
      : visits > 0
        ? 'Ya te están visitando. Comparte tu web para que lleguen los primeros contactos.'
        : 'Cuando tu web reciba su primera visita, aquí verás cómo te va.'
  return (
    <div className="relative isolate overflow-hidden rounded-[24px] bg-night p-6 text-white sm:p-7">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(#d7f25c_1px,transparent_1px),linear-gradient(90deg,#d7f25c_1px,transparent_1px)] [background-size:24px_24px]"
      />
      <p className="text-[10px] font-semibold tracking-[0.13em] text-[#a6a39c]">TODAS TUS WEBS · ÚLTIMOS 30 DÍAS</p>
      <dl className="mt-5 grid grid-cols-3 gap-3">
        {[
          ['Visitas', visits],
          ['Contactos', contacts],
          ['Pedidos', orders],
        ].map(([name, value]) => (
          <div key={name} className="flex flex-col-reverse gap-1">
            <dt className="text-[11px] text-[#a9a7a0]">{name}</dt>
            <dd className="text-[34px] font-semibold leading-none tabular-nums tracking-[-0.04em] text-lime sm:text-[42px]">
              {ready ? value : '–'}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-lime">
          <Cuyi anim={contacts > 0 ? 'celebra' : 'saluda'} px={2.5} />
        </span>
        <p aria-live="polite" className="text-sm leading-snug text-[#dedbd3]">
          {message}
        </p>
      </div>
    </div>
  )
}

Totals.propTypes = {
  sites: PropTypes.arrayOf(PropTypes.shape({ data: PropTypes.object })),
}

// "Mis métricas": todas las webs del cliente en un solo lugar. Cada web tiene su propio panel y su propio plan
// (3 meses gratis desde la primera visita real; después Básico o Pro, por mes y por web).
export default function MyMetrics() {
  const sites = useAsync(async ({ signal }) => {
    const contracts = await contractService.getMine({ signal })
    const list = (Array.isArray(contracts) ? contracts : contracts?.content ?? []).filter((c) => c.status !== 'CANCELLED')
    const results = await Promise.all(
      list.map((contract) =>
        metricsService
          .get(contract.id, { signal })
          .then((data) => ({ contract, data }))
          .catch(() => null),
      ),
    )
    return results
      .filter((item) => item && (item.data.enabled || item.data.requested))
      .sort((a, b) => rank(a.data) - rank(b.data))
  }, [])

  return (
    <main className="mx-auto w-full max-w-[1248px] px-4 pb-20 pt-[45px] md:px-6 md:pt-[70px]">
      <Breadcrumbs items={[{ label: 'Resumen', to: '/' }, { label: 'Mis métricas' }]} />
      <section className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-stretch">
        <div className="flex flex-col justify-center">
          <p className="text-[11px] font-semibold tracking-[0.13em]">MÉTRICAS DEVUTEC</p>
          <h1 className="mt-2 text-[34px] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[48px]">
            Tus webs, <em className="text-escrow">en un solo lugar.</em>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Cada web tiene su panel y su plan: los 3 primeros meses son gratis desde la primera visita real y después eliges
            Básico o Pro, por mes y por web. Entra a cada una para ver el detalle o descargar su reporte.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2 text-[11px]">
            <li className="rounded-full border border-line bg-surface px-3 py-1.5">
              <strong className="font-semibold">Básico</strong> S/ 19 al mes
            </li>
            <li className="rounded-full border border-line bg-surface px-3 py-1.5">
              <strong className="font-semibold">Pro</strong> S/ 39 al mes
            </li>
            <li className="rounded-full bg-lime px-3 py-1.5 text-night">
              <strong className="font-semibold">−25 %</strong> desde tu segunda web con plan (S/ 14 y S/ 29)
            </li>
          </ul>
        </div>
        <Totals sites={sites.data} />
      </section>

      <div className="mt-10">
        {sites.loading ? (
          <>
            <LoadingNotice loading what="tus métricas" />
          </>
        ) : sites.error ? (
          <ErrorState message={sites.error} onRetry={sites.reload} />
        ) : sites.data.length === 0 ? (
          <EmptyState
            title="Todavía no tienes webs con métricas"
            message="Cuando publiques un proyecto web, marca «Quiero ver cuántas personas visitan mi web». El estudiante las deja instaladas y aquí verás todas tus webs."
          />
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sites.data.map(({ contract, data }) => (
              <SiteCard key={contract.id} contract={contract} data={data} />
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
