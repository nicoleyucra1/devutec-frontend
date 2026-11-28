import PropTypes from 'prop-types'
import { useRef, useState } from 'react'
import Button from '../ui/Button'
import { useAsync } from '../../hooks/useAsync'
import { assetService } from '../../services/assetService'
import { errorMessage } from '../../utils/errorMessage'
import { idType } from '../../utils/propShapes'
import { ASSET_ACCEPT, checkAsset, formatSize } from './assetLimits'

function plural(count, one, many) {
  return `${count} ${count === 1 ? one : many}`
}

// Archivos del negocio en el proyecto y en el contrato.
// - El cliente, el estudiante contratado y el admin los ven y descargan (el backend decide quién puede).
// - Los demás estudiantes solo ven cuántos hay: así saben que el cliente ya tiene logo o carta.
// - Con el proyecto abierto, el dueño puede agregar o quitar archivos.
export default function ProjectAssetsCard({ projectId, canEdit = false }) {
  const assets = useAsync((options) => assetService.list(projectId, options), [projectId])
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(null)
  const [error, setError] = useState(null)

  const data = assets.data
  if (!data) return null
  const total = data.images + data.pdfs
  if (total === 0 && !canEdit) return null

  const run = async (key, action) => {
    setError(null)
    setBusy(key)
    try {
      await action()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(null)
    }
  }

  const add = (fileList) =>
    run('upload', async () => {
      let current = data.files
      for (const file of Array.from(fileList ?? [])) {
        const problem = checkAsset(file, current)
        if (problem) throw new Error(`${file.name}: ${problem}`)
        const asset = await assetService.upload(file)
        await assetService.attach(projectId, [asset.id])
        current = [...current, asset]
      }
      assets.reload()
    }).catch(() => {})

  return (
    <section aria-label="Archivos del negocio" className="rounded-2xl border border-line bg-surface p-5">
      <p className="text-[10px] font-semibold tracking-[0.12em] text-muted">ARCHIVOS DEL NEGOCIO</p>
      {!data.canDownload ? (
        <p className="mt-2 text-sm">
          El cliente adjuntó {[data.images && plural(data.images, 'imagen', 'imágenes'), data.pdfs && plural(data.pdfs, 'PDF', 'PDF')].filter(Boolean).join(' y ')}{' '}
          de su negocio (logo, fotos o carta). Podrás descargarlos cuando te contraten.
        </p>
      ) : total === 0 ? (
        <p className="mt-2 text-sm text-muted">Adjunta tu logo, fotos o 1 PDF de máximo 2 páginas para que el estudiante respete tu marca.</p>
      ) : (
        <ul className="mt-3 grid gap-2">
          {data.files.map((asset) => (
            <li key={asset.id} className="flex min-w-0 flex-col gap-2 rounded-xl border border-line bg-paper p-3 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold" title={asset.fileName}>
                  <span aria-hidden="true">{asset.kind === 'PDF' ? '📄 ' : '🖼️ '}</span>
                  {asset.fileName}
                </p>
                <p className="text-xs text-muted">
                  {asset.kind === 'PDF' ? `PDF · ${plural(asset.pages ?? 1, 'página', 'páginas')}` : 'Imagen'} · {formatSize(asset.sizeBytes)}
                </p>
                {asset.summary && <p className="mt-1 text-xs leading-relaxed text-[#55534e] dark:text-gray-600">{asset.summary}</p>}
              </div>
              <div className="flex shrink-0 gap-1.5">
                <Button variant="secondary" loading={busy === `down-${asset.id}`} onClick={() => run(`down-${asset.id}`, () => assetService.download(asset))} className="px-3 py-1.5 text-xs">
                  Descargar
                </Button>
                {canEdit && (
                  <Button
                    variant="ghost"
                    loading={busy === `del-${asset.id}`}
                    onClick={() => run(`del-${asset.id}`, async () => {
                      await assetService.remove(asset.id)
                      assets.reload()
                    })}
                    aria-label={`Quitar ${asset.fileName}`}
                    className="px-3 py-1.5 text-xs"
                  >
                    Quitar
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {data.canDownload && total > 0 && (
        <p className="mt-3 text-xs text-muted">DEVUTEC revisó y limpió cada archivo: las imágenes se volvieron a generar y al PDF se le quitó todo lo que podía ejecutarse.</p>
      )}
      {canEdit && data.canDownload && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept={ASSET_ACCEPT}
            multiple
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={async (event) => {
              const picked = event.target.files
              await add(picked)
              event.target.value = ''
            }}
          />
          <Button variant="secondary" loading={busy === 'upload'} onClick={() => inputRef.current?.click()} className="mt-3 w-full">
            {busy === 'upload' ? 'Revisando…' : 'Agregar archivos'}
          </Button>
        </>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs text-error">
          {error}
        </p>
      )}
    </section>
  )
}

ProjectAssetsCard.propTypes = {
  projectId: idType.isRequired,
  canEdit: PropTypes.bool,
}
