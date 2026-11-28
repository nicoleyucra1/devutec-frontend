import PropTypes from 'prop-types'
import Cuyi from '../brand/Cuyi'
import ButtonLink from '../projects/ButtonLink'
import { rehireLink } from './rehireLink'

// Contrato terminado (cliente): volver a trabajar con el mismo estudiante. Tiene 48 horas para postular.
export default function RehireCard({ freelancerUserId, freelancerName }) {
  const firstName = freelancerName?.split(' ')[0] ?? 'el estudiante'
  return (
    <article className="flex flex-wrap items-center gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-[30px]">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-lime">
        <Cuyi anim="celebra" px={2.6} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold tracking-[0.13em] text-escrow">VOLVER A CONTRATAR</p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">¿Te gustó trabajar con {firstName}?</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Publica tu próximo proyecto con invitación para {firstName}: por 48 horas será solo para {firstName}. Si no
          postula a tiempo, se abre para todos los estudiantes.
        </p>
      </div>
      <ButtonLink to={rehireLink(freelancerUserId, freelancerName)} variant="lime">
        Volver a contratar
      </ButtonLink>
    </article>
  )
}

RehireCard.propTypes = {
  freelancerUserId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  freelancerName: PropTypes.string,
}
