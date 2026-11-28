// Link para crear un proyecto nuevo con invitación para este estudiante (volver a contratar)
export function rehireLink(freelancerUserId, freelancerName) {
  return `/projects/new?invitar=${freelancerUserId}&nombre=${encodeURIComponent(freelancerName ?? '')}`
}
