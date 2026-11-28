import PropTypes from 'prop-types'

const WHEN = new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })

// En el detalle del proyecto: si es una invitación de «volver a contratar» y sigue siendo exclusiva
export default function InvitationBanner({ project, viewerId }) {
  const status = project.invitationStatus
  if (status !== 'PENDING' && status !== 'ACCEPTED') return null
  const name = project.invitedFreelancerName?.split(' ')[0] ?? 'el estudiante'
  const until = project.inviteExpiresAt ? WHEN.format(new Date(project.inviteExpiresAt)) : ''
  const isOwner = viewerId === project.clientId
  const isInvited = viewerId === project.invitedFreelancerUserId

  let text
  if (isOwner) {
    text =
      status === 'ACCEPTED'
        ? `${name} ya postuló a tu invitación. Revisa su propuesta: mientras decides, el proyecto sigue siendo solo para ${name}.`
        : `Invitaste a ${name}: el proyecto es solo para ${name} hasta el ${until}. Si no postula, se abre para todos.`
  } else if (isInvited) {
    text =
      status === 'ACCEPTED'
        ? 'Ya postulaste a esta invitación. El cliente está revisando tu propuesta.'
        : `${project.clientName ?? 'El cliente'} quiere volver a trabajar contigo. Es solo para ti hasta el ${until}: después se abre para todos.`
  } else {
    return null
  }

  return (
    <p role="status" className="mt-4 rounded-xl border border-escrow/40 bg-escrow-light px-4 py-3 text-sm leading-relaxed text-escrow">
      <strong className="font-semibold">🔁 Invitación privada.</strong> {text}
    </p>
  )
}

InvitationBanner.propTypes = {
  project: PropTypes.shape({
    clientId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    clientName: PropTypes.string,
    invitationStatus: PropTypes.string,
    invitedFreelancerUserId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    invitedFreelancerName: PropTypes.string,
    inviteExpiresAt: PropTypes.string,
  }).isRequired,
  viewerId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
}
