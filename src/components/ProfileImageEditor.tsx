import { useCallback, useState } from 'react'
import Cropper from 'react-easy-crop'
import type { Area } from 'react-easy-crop'
import { getCroppedImage } from '../utils/cropImage'

type ProfileImageEditorProps = {
  imageSrc: string
  onCancel: () => void
  onSave: (croppedDataUrl: string) => void
}

export default function ProfileImageEditor({ imageSrc, onCancel, onSave }: ProfileImageEditorProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const onCropComplete = useCallback((_: Area, croppedArea: Area) => {
    setCroppedAreaPixels(croppedArea)
  }, [])

  const handleSave = useCallback(async () => {
    if (!croppedAreaPixels) return
    setIsSaving(true)
    try {
      const cropped = await getCroppedImage(imageSrc, croppedAreaPixels)
      onSave(cropped)
    } catch (error) {
      console.error('Failed to crop image', error)
    } finally {
      setIsSaving(false)
    }
  }, [croppedAreaPixels, imageSrc, onSave])

  return (
    <div className="call-modal">
      <div className="call-container" style={{ background: '#fff', color: '#000' }}>
        <div className="call-header" style={{ color: '#000' }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: '1rem' }}>Edit profile photo</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
              Crop your image and save.
            </div>
          </div>
          <button className="button secondary" onClick={onCancel}>
            ✕
          </button>
        </div>

        <div style={{ position: 'relative', width: '100%', height: 320, background: '#000', borderRadius: 18, overflow: 'hidden' }}>
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              boxShadow: '0 0 0 9999px rgba(0,0,0,0.55)',
              pointerEvents: 'none',
            }}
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
            {isSaving ? 'Saving…' : 'Save photo'}
          </button>
        </div>
      </div>
    </div>
  )
}
