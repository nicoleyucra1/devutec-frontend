import PropTypes from 'prop-types'

// Insignias del estudiante: si está disponible o con un proyecto en curso, si se registró con correo universitario
// (.edu.pe) y si el admin aprobó su carnet
export default function VerificationBadges({ profile, className = '' }) {
  const hasStatus = typeof profile?.activeProjects === 'number'
  if (!hasStatus && !profile?.universityEmail && !profile?.carnetVerified) return null
  const busy = profile.activeProjects > 0
  return (
    <span className={`flex flex-wrap gap-1.5 ${className}`}>
      {hasStatus && (
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            busy ? 'bg-pending-light text-pending' : 'bg-escrow-light text-escrow'
          }`}
        >
          <span aria-hidden="true">{busy ? '⏳' : '🟢'}</span>
          {busy ? `Con ${profile.activeProjects === 1 ? 'un proyecto' : `${profile.activeProjects} proyectos`} en curso` : 'Disponible'}
        </span>
      )}
      {profile.universityEmail && (
        <span className="inline-flex items-center gap-1 rounded-full bg-escrow-light px-2.5 py-1 text-[11px] font-semibold text-escrow">
          <span aria-hidden="true">🎓</span> Correo universitario
        </span>
      )}
      {profile.carnetVerified && (
        <span className="inline-flex items-center gap-1 rounded-full bg-escrow-light px-2.5 py-1 text-[11px] font-semibold text-escrow">
          <span aria-hidden="true">🪪</span> Carnet verificado
        </span>
      )}
    </span>
  )
}

VerificationBadges.propTypes = {
  profile: PropTypes.shape({
    universityEmail: PropTypes.bool,
    carnetVerified: PropTypes.bool,
    activeProjects: PropTypes.number,
  }),
  className: PropTypes.string,
}
