import { useParams } from 'react-router-dom'
import { LogoMark } from '../components/brand/Logo'
import ButtonLink from '../components/projects/ButtonLink'
import { useAsync } from '../hooks/useAsync'
import { certificateService } from '../services/certificateService'

const DAY = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long', year: 'numeric' })
const day = (value) => (value ? DAY.format(new Date(`${value}T12:00:00`)) : '')

// Certificado verificable (público): lo abre cualquiera con el link o el código, sin iniciar sesión
export default function CertificatePage() {
  const { code } = useParams()
  const { data, error, loading } = useAsync((options) => certificateService.verify(code, options), [code])

  return (
    <main className="mx-auto w-full max-w-[860px] px-5 pb-20 pt-10">
      {loading && <p className="text-center text-sm text-muted">Verificando el certificado…</p>}

      {error && (
        <div className="rounded-2xl border border-line bg-surface p-10 text-center">
          <p className="text-[11px] font-semibold tracking-[0.13em] text-error">NO VERIFICADO</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">No existe un certificado con el código {code}</h1>
          <p className="mt-2 text-sm text-muted">Revisa que el código esté bien escrito. Los certificados de DEVUTEC empiezan con «DV-».</p>
          <ButtonLink to="/" variant="secondary" className="mt-6">
            Ir a DEVUTEC
          </ButtonLink>
        </div>
      )}

      {data && (
        <article className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-8 shadow-[0_24px_60px_rgba(14,14,12,0.08)] sm:p-12">
          {/* Marco decorativo */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[22px] border border-dashed border-line" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-lg font-bold">
                <LogoMark width={30} />
                <span>
                  DEV<span className="text-escrow">UTEC</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-escrow-light px-3 py-1 text-xs font-semibold text-escrow">
                ✓ Certificado verificado
              </span>
            </div>

            <p className="mt-10 text-[11px] font-semibold tracking-[0.18em] text-muted">CERTIFICADO DE TRABAJO TERMINADO</p>
            <p className="mt-3 text-sm text-muted">DEVUTEC certifica que</p>
            <h1 className="mt-1 text-[clamp(32px,5vw,48px)] font-semibold leading-tight tracking-[-0.03em]">{data.studentName}</h1>
            {data.university && <p className="text-sm text-muted">Estudiante de {data.university}</p>}

            <p className="mt-6 max-w-[640px] text-[15px] leading-relaxed">
              completó el proyecto {data.category ? <strong>{data.category.toLowerCase()}</strong> : null}{' '}
              <strong className="font-semibold text-escrow">«{data.projectTitle}»</strong>
              {data.clientName ? (
                <>
                  {' '}para <strong>{data.clientName}</strong>
                </>
              ) : null}
              , con pago protegido por la garantía de DEVUTEC y cada etapa aprobada por el cliente.
            </p>

            {data.stages.length > 0 && (
              <ol className="mt-6 flex flex-wrap gap-2" aria-label="Etapas aprobadas">
                {data.stages.map((stage) => (
                  <li key={stage} className="rounded-full border border-line bg-paper px-3 py-1 text-xs">
                    ✓ {stage}
                  </li>
                ))}
              </ol>
            )}

            {data.clientRating && (
              <figure className="mt-6 rounded-2xl bg-paper p-5">
                <p className="text-lg text-pending" aria-label={`${data.clientRating} de 5 estrellas`}>
                  {'★'.repeat(data.clientRating)}
                  <span className="text-line">{'★'.repeat(5 - data.clientRating)}</span>
                </p>
                {data.clientComment && <blockquote className="mt-1 text-sm leading-relaxed">“{data.clientComment}”</blockquote>}
                {data.clientName && <figcaption className="mt-1 text-xs text-muted">— {data.clientName}</figcaption>}
              </figure>
            )}

            <dl className="mt-8 grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.13em] text-muted">INICIO</dt>
                <dd className="mt-1">{day(data.startedOn)}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.13em] text-muted">TERMINADO</dt>
                <dd className="mt-1">{day(data.completedOn)}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-[0.13em] text-muted">CÓDIGO</dt>
                <dd className="mt-1 font-mono tracking-wider">{data.code}</dd>
              </div>
            </dl>
            <p className="mt-6 text-[11px] leading-relaxed text-muted">
              Este certificado se puede verificar en cualquier momento en {data.verifyUrl}. No muestra montos ni datos de contacto.
            </p>
          </div>
        </article>
      )}
    </main>
  )
}
