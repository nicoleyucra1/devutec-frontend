import PropTypes from 'prop-types'
import { useId, useRef } from 'react'
import Button from '../ui/Button'
import AssetChips from './AssetChips'
import { ASSET_ACCEPT, ASSET_LIMITS } from './assetLimits'
import { useAssetUpload } from './useAssetUpload'
import { assetShape } from '../../utils/propShapes'

// Sección del formulario para adjuntar el logo, fotos y un PDF del negocio
export default function AssetUploader({ assets, onChange }) {
  const id = useId()
  const inputRef = useRef(null)
  const { upload, remove, uploading, removing, error } = useAssetUpload(assets, onChange)

  return (
    <div className="grid gap-3">
      <div className="flex flex-col gap-3 rounded-xl border border-dashed border-gray-300 bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-muted">
          Tu logo, fotos de tus productos o tu local (JPG o PNG) y 1 PDF de máximo 2 páginas, como tu carta o catálogo. Hasta{' '}
          {ASSET_LIMITS.images} imágenes y 5 MB por archivo.
        </p>
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept={ASSET_ACCEPT}
          multiple
          className="sr-only"
          onChange={async (event) => {
            const files = event.target.files
            await upload(files)
            event.target.value = ''
          }}
        />
        <Button variant="secondary" loading={uploading} onClick={() => inputRef.current?.click()} className="w-full shrink-0 sm:w-auto">
          {uploading ? 'Revisando…' : 'Adjuntar archivos'}
        </Button>
      </div>
      <AssetChips assets={assets} onRemove={remove} removing={removing} />
      {error && (
        <p role="alert" className="text-xs text-error">
          {error}
        </p>
      )}
      <p className="text-xs text-muted">
        Revisamos y limpiamos cada archivo antes de guardarlo. Solo el estudiante que contrates podrá descargarlos.
      </p>
    </div>
  )
}

AssetUploader.propTypes = {
  assets: PropTypes.arrayOf(assetShape).isRequired,
  onChange: PropTypes.func.isRequired,
}
