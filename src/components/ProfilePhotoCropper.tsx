import { useCallback, useState } from 'react'
import Cropper from 'react-easy-crop'
import type { Area } from 'react-easy-crop'
import { getCroppedImage } from '../utils/cropImage'

type ProfilePhotoCropperProps = {
  imageSrc: string
  onCancel: () => void
  onSave: (croppedDataUrl: string) => void
}

export default function ProfilePhotoCropper({ imageSrc, onCancel, onSave }: ProfilePhotoCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const onCropComplete = useCallback((_: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  const handleSave = useCallback(async () => {
    if (!croppedAreaPixels) return
    setIsSaving(true)
    try {
      const cropped = await getCroppedImage(imageSrc, croppedAreaPixels)
      onSave(cropped)
    } catch (error) {
      console.error('Error cropping image', error)
    } finally {
      setIsSaving(false)
    }
  }, [croppedAreaPixels, imageSrc, onSave])

  return (
    <div className="call-modal" style={{ padding: 0 }}>
      <div className="call-container" style={{ maxWidth: 380, width: '100%', padding: 16 }}>
        <div className="call-header" style={{ gap: 12 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: '1rem' }}>Crop your photo</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
              Adjust the crop and save when ready.
            </div>
          </div>
          <button className="button secondary" onClick={onCancel}>
            ✕
          </button>
        </div>

        <div style={{ position: 'relative', width: '100%', height: 260, background: '#000' }}>
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
            showGrid={false}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
          <label style={{ flex: 1 }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: 6 }}>Zoom</div>
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </label>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button className="button secondary" onClick={onCancel} disabled={isSaving}>
            Cancel
          </button>
          <button className="button" onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Saving…' : 'Save Photo'}
          </button>
        </div>
      </div>
    </div>
  )
}
