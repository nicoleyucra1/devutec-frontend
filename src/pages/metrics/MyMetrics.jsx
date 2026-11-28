import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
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
  return (
    <li className={`flex min-w-0 flex-col gap-4 rounded-2xl border bg-surface p-5 ${paid ? 'border-escrow ring-1 ring-escrow' : 'border-line'}`}>
      <div className="min-w-0">
        <p className="flex min-w-0 items-center gap-2 text-base font-semibold" title={contract.projectTitle}>
          {paid && (
            <span aria-label="Plan activo" title="Plan activo" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-escrow text-[12px] text-white">
              ★
            </span>
          )}
          <span className="truncate">{contract.projectTitle}</span>
        </p>
        <p className="mt-0.5 truncate text-xs text-muted">{data.allowedOrigin ?? 'La web todavía no envía datos reales'}</p>
        <span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${label.tone}`}>{label.text}</span>
      </div>
      {summary ? (
        <dl className="grid grid-cols-3 gap-2 text-center">
          {[
            ['Visitas', summary.visits],
            ['Contactos', summary.contacts],
            ['Pedidos y reservas', summary.orders + summary.reservations],
          ].map(([name, value]) => (
            <div key={name} className="rounded-xl bg-paper p-2.5">
              <dt className="text-[10px] text-muted">{name}</dt>
              <dd className="text-lg font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        data.enabled && <p className="text-xs text-muted">El panel está bloqueado hasta que elijas un plan.</p>
      )}
      <Link
        to={`/contracts/${contract.id}/metricas`}
        className="mt-auto inline-flex min-h-10 items-center justify-center rounded-[10px] border border-ink px-4 text-sm font-semibold transition hover:bg-ink hover:text-white"
      >
        {data.enabled ? 'Ver panel' : 'Activar métricas'}
      </Link>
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
      <p className="mt-6 text-[11px] font-semibold tracking-[0.13em]">MÉTRICAS DEVUTEC</p>
      <h1 className="mt-2 text-[32px] font-semibold tracking-[-0.02em] md:text-[42px]">Tus webs en un solo lugar.</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Cada web tiene su panel y su plan: los 3 primeros meses son gratis desde la primera visita real y después eliges Básico o
        Pro, por mes y por web. Entra a cada una para ver el detalle o descargar su reporte.
      </p>
      <p className="mt-3 max-w-2xl rounded-[10px] bg-escrow-light px-3 py-2 text-xs text-escrow">
        <strong className="font-semibold">★ Plan activo</strong> aparece arriba. Desde tu segunda web con plan, cada web adicional
        cuesta 25 % menos: Básico S/ 14 y Pro S/ 29 al mes (en vez de S/ 19 y S/ 39).
      </p>

      <div className="mt-10">
        {sites.loading ? (
          <>
            <p className="text-sm text-muted">Cargando tus métricas…</p>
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
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sites.data.map(({ contract, data }) => (
              <SiteCard key={contract.id} contract={contract} data={data} />
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
