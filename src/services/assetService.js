import api from './api'

// Archivos del negocio (logo, fotos y 1 PDF de máximo 2 páginas). El backend revisa y limpia cada archivo.
// Un asset: { id, kind: 'IMAGE' | 'PDF', fileName, contentType, sizeBytes, pages, summary, createdAt }
export const assetService = {
  // Sube un archivo (campo "file"). Queda sin proyecto hasta que el cliente lo publica.
  upload: (file) => {
    const form = new FormData()
    form.append('file', file)
    return api.post('/project-assets', form).then((res) => res.data)
  },

  remove: (id) => api.delete(`/project-assets/${id}`),

  // Une al proyecto recién publicado los archivos que el cliente subió mientras lo armaba
  attach: (projectId, assetIds) => api.post(`/projects/${projectId}/assets`, { assetIds }).then((res) => res.data),

  // { canDownload, images, pdfs, files }. Sin permiso (un estudiante aún no contratado) solo llegan los conteos.
  list: (projectId, { signal } = {}) => api.get(`/projects/${projectId}/assets`, { signal }).then((res) => res.data),

  // Descarga con la sesión (no es un link público) y la guarda con su nombre. Nunca se abre dentro de DEVUTEC.
  download: async (asset) => {
    const res = await api.get(`/project-assets/${asset.id}/file`, { responseType: 'blob' })
    const url = URL.createObjectURL(res.data)
    const link = document.createElement('a')
    link.href = url
    link.download = asset.fileName
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  },
}
