import { useState } from 'react'
import PropTypes from 'prop-types'
import ButtonLink from '../projects/ButtonLink'
import { useAsync } from '../../hooks/useAsync'
import { certificateService } from '../../services/certificateService'

// LinkedIn: «Agregar licencia o certificación» con los datos ya llenos
function linkedInUrl(certificate) {
  const date = new Date(`${certificate.completedOn ?? certificate.issuedOn}T12:00:00`)
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: `Proyecto ${certificate.category ? `${certificate.category} ` : ''}en DEVUTEC: ${certificate.projectTitle}`,
    organizationName: 'DEVUTEC',
    issueYear: String(date.getFullYear()),
    issueMonth: String(date.getMonth() + 1),
    certUrl: certificate.verifyUrl,
    certId: certificate.code,
  })
  return `https://www.linkedin.com/profile/add?${params}`
}

// Contrato terminado: el certificado verificable (para el CV o LinkedIn del estudiante)
export default function CertificateCard({ contractId, isClient }) {
  const { data, error } = useAsync((options) => certificateService.forContract(contractId, options), [contractId])
  const [copied, setCopied] = useState(false)
  if (error || !data) return null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(data.verifyUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className="rounded-2xl border border-line bg-surface p-6 sm:p-[30px]">
      <p className="text-[10px] font-semibold tracking-[0.13em] text-escrow">CERTIFICADO VERIFICABLE</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight">
        {isClient ? 'Este trabajo quedó certificado por DEVUTEC' : '🎓 Tu trabajo quedó certificado'}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">
        {isClient
          ? 'El estudiante puede mostrarlo en su CV: cualquiera lo verifica con el código, sin ver montos ni datos de contacto.'
          : 'Ponlo en tu CV o en LinkedIn: cualquiera lo verifica con el código, sin ver montos ni datos de contacto.'}
      </p>
      <p className="mt-4 inline-block rounded-lg bg-paper px-3 py-1.5 font-mono text-sm tracking-wider">{data.code}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <ButtonLink to={`/certificados/${data.code}`} variant="secondary">
          Ver certificado
        </ButtonLink>
        <button type="button" onClick={copy} className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold transition hover:border-ink">
          {copied ? '¡Link copiado!' : 'Copiar link'}
        </button>
        {!isClient && (
          <a
            href={linkedInUrl(data)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#0a66c2] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Agregar a LinkedIn
          </a>
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link del certificado copiado' : ''}
      </span>
    </article>
  )
}

CertificateCard.propTypes = {
  contractId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  isClient: PropTypes.bool,
}
