import PropTypes from 'prop-types'
import { assetShape } from '../../utils/propShapes'

// Archivos que el cliente ya subió, como chips con su nombre y un botón para quitarlos
export default function AssetChips({ assets, onRemove, removing }) {
  if (assets.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Archivos adjuntos">
      {assets.map((asset) => (
        <li key={asset.id} className="flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-line bg-paper py-1 pl-3 pr-1 text-xs">
          <span aria-hidden="true">{asset.kind === 'PDF' ? '📄' : '🖼️'}</span>
          <span className="min-w-0 truncate" title={asset.summary ?? asset.fileName}>
            {asset.fileName}
          </span>
          {onRemove && (
            <button
              type="button"
              onClick={() => onRemove(asset)}
              disabled={removing === asset.id}
              aria-label={`Quitar ${asset.fileName}`}
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-muted transition hover:bg-line hover:text-ink disabled:opacity-50"
            >
              ×
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

AssetChips.propTypes = {
  assets: PropTypes.arrayOf(assetShape).isRequired,
  onRemove: PropTypes.func,
  removing: PropTypes.number,
}
