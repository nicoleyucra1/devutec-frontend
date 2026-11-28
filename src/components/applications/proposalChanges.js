// ¿La propuesta cambia el precio o el plazo del proyecto?
export function proposalChanges(application, budget) {
  const projectBudget = application.projectBudget ?? budget
  const priceChanged = projectBudget != null && Number(application.proposedPrice) !== Number(projectBudget)
  const deadlineChanged = Boolean(
    application.proposedDeadline && application.projectDeadline && application.proposedDeadline !== application.projectDeadline,
  )
  const splitChanged = Array.isArray(application.stagePercents) && application.stagePercents.join(',') !== '10,30,40,10'
  return priceChanged || deadlineChanged || splitChanged
}
