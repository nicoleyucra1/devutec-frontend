// Mismos límites que el backend: se revisan antes de subir para avisar al toque
export const ASSET_LIMITS = { images: 6, pdfs: 1, maxBytes: 5 * 1024 * 1024 }
export const ASSET_ACCEPT = 'image/png,image/jpeg,application/pdf,.png,.jpg,.jpeg,.pdf'

// Devuelve el error para mostrar o null si el archivo se puede subir
export function checkAsset(file, assets) {
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
  const isImage = ['image/png', 'image/jpeg'].includes(file.type) || /\.(png|jpe?g)$/i.test(file.name)
  if (!isPdf && !isImage) return 'Solo se pueden subir imágenes JPG o PNG, o un PDF.'
  if (file.size > ASSET_LIMITS.maxBytes) return 'El archivo puede pesar como máximo 5 MB.'
  const pdfs = assets.filter((asset) => asset.kind === 'PDF').length
  const images = assets.length - pdfs
  if (isPdf && pdfs >= ASSET_LIMITS.pdfs) return 'Puedes adjuntar solo 1 PDF. Quita el anterior para subir otro.'
  if (isImage && images >= ASSET_LIMITS.images) return `Puedes adjuntar hasta ${ASSET_LIMITS.images} imágenes.`
  return null
}

export function formatSize(bytes) {
  return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}
