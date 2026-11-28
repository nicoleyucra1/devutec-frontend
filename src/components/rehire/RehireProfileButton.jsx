import PropTypes from 'prop-types'
import ButtonLink from '../projects/ButtonLink'
import { useAsync } from '../../hooks/useAsync'
import { useAuth } from '../../hooks/useAuth'
import { invitationService } from '../../services/invitationService'
import { rehireLink } from './rehireLink'

// En el perfil de un estudiante: si el cliente ya terminó un proyecto con él, puede volver a contratarlo
function ForClient({ userId, name }) {
  const { data } = useAsync((options) => invitationService.candidates(options), [])
  if (!data?.some((candidate) => String(candidate.userId) === String(userId))) return null
  return (
    <ButtonLink to={rehireLink(userId, name)} variant="lime" className="mt-4">
      🔁 Volver a contratar
    </ButtonLink>
  )
}

ForClient.propTypes = {
  userId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  name: PropTypes.string,
}

export default function RehireProfileButton({ userId, name }) {
  const { user } = useAuth()
  if (user?.rol !== 'CLIENT') return null
  return <ForClient userId={userId} name={name} />
}

RehireProfileButton.propTypes = {
  userId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  name: PropTypes.string,
}
