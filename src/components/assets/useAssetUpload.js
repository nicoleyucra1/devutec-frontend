import { useState } from 'react'
import { assetService } from '../../services/assetService'
import { errorMessage } from '../../utils/errorMessage'
import { checkAsset } from './assetLimits'

// Sube y quita archivos del negocio. assets y onChange vienen de la página, para que el chat y el
// formulario compartan la misma lista.
export function useAssetUpload(assets, onChange) {
  const [uploading, setUploading] = useState(false)
  const [removing, setRemoving] = useState(null)
  const [error, setError] = useState(null)

  const upload = async (fileList) => {
    const files = Array.from(fileList ?? [])
    if (files.length === 0) return []
    setError(null)
    setUploading(true)
    const added = []
    let current = assets
    try {
      for (const file of files) {
        const problem = checkAsset(file, current)
        if (problem) {
          setError(`${file.name}: ${problem}`)
          continue
        }
        try {
          const asset = await assetService.upload(file)
          added.push(asset)
          current = [...current, asset]
          onChange(current)
        } catch (err) {
          setError(`${file.name}: ${errorMessage(err)}`)
        }
      }
    } finally {
      setUploading(false)
    }
    return added
  }

  const remove = async (asset) => {
    setError(null)
    setRemoving(asset.id)
    try {
      await assetService.remove(asset.id)
      onChange(assets.filter((item) => item.id !== asset.id))
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setRemoving(null)
    }
  }

  return { upload, remove, uploading, removing, error }
}
