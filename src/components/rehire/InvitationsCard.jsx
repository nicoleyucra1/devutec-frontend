import { useState } from 'react'
import Cuyi from '../brand/Cuyi'
import ButtonLink from '../projects/ButtonLink'
import { useAsync } from '../../hooks/useAsync'
import { useToast } from '../../hooks/useToast'
import { invitationService } from '../../services/invitationService'
import { errorMessage } from '../../utils/errorMessage'
import { formatBudget } from '../../utils/format'

// Panel del estudiante: clientes que quieren volver a trabajar con él. Tiene 48 horas de exclusividad para postular.
export default function InvitationsCard() {
  const toast = useToast()
  const { data, reload } = useAsync((options) => invitationService.mine(options), [])
  const [busyId, setBusyId] = useState(null)
  if (!data?.length) return null

  const decline = async (invitation) => {
    setBusyId(invitation.projectId)
    try {
      await invitationService.decline(invitation.projectId)
      toast.info(`Listo: «${invitation.projectTitle}» ya está abierto para otros estudiantes.`)
      reload()
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section aria-label="Invitaciones" className="mb-6 rounded-2xl border border-escrow/40 bg-escrow-light p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime">
          <Cuyi anim="celebra" px={2} />
        </span>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.13em] text-escrow">TE INVITARON</p>
          <h2 className="text-lg font-semibold tracking-tight">
            {data.length === 1 ? 'Un cliente quiere volver a trabajar contigo' : `${data.length} clientes quieren volver a trabajar contigo`}
          </h2>
        </div>
      </div>
      <ul className="mt-4 grid gap-2.5">
        {data.map((invitation) => (
          <li key={invitation.projectId} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface p-4">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{invitation.projectTitle}</p>
              <p className="text-xs text-muted">
                {invitation.clientName} · presupuesto {formatBudget(invitation.budget)}
              </p>
              <p className="mt-1 text-xs font-semibold text-pending">
                ⏳ Es solo para ti por {invitation.hoursLeft === 1 ? '1 hora' : `${invitation.hoursLeft} horas`} más
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => decline(invitation)}
                disabled={busyId === invitation.projectId}
                className="rounded-xl border border-line px-3.5 py-2 text-xs font-semibold text-muted transition hover:border-ink hover:text-ink disabled:opacity-60"
              >
                No puedo
              </button>
              <ButtonLink to={`/projects/${invitation.projectId}`} variant="lime">
                Ver y postular
              </ButtonLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
