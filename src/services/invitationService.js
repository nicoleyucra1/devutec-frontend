import api from './api'

// «Volver a contratar»: el cliente invita a un estudiante con el que ya terminó un proyecto; el estudiante tiene
// 48 horas de exclusividad para postular antes de que el proyecto se haga público
export const invitationService = {
  async mine({ signal } = {}) {
    const { data } = await api.get('/invitations', { signal })
    return data
  },

  async decline(projectId) {
    await api.post(`/invitations/${projectId}/decline`)
  },

  async candidates({ signal } = {}) {
    const { data } = await api.get('/invitations/candidates', { signal })
    return data
  },
}
