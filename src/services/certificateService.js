import api from './api'

// Certificado verificable de un trabajo terminado en DEVUTEC
export const certificateService = {
  // Cliente o estudiante de un contrato terminado (se crea la primera vez)
  async forContract(contractId, { signal } = {}) {
    const { data } = await api.get(`/contracts/${contractId}/certificate`, { signal })
    return data
  },

  // Público: cualquiera lo verifica con el código
  async verify(code, { signal } = {}) {
    const { data } = await api.get(`/certificates/${encodeURIComponent(code)}`, { signal })
    return data
  },
}
