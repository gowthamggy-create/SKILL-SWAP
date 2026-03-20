import { useCallback, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../context/ProfileContext'
import ProfileImageEditor from '../components/ProfileImageEditor'

/**
 * Profile screen showing the user's saved profile data.
 * This is kept private and only used for matching.
 */
export default function Profile() {
  const navigate = useNavigate()
  const { profile, setProfile } = useProfile()
  const [photoCropSrc, setPhotoCropSrc] = useState<string | null>(null)
  const [isEditingPhoto, setIsEditingPhoto] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const skillsIteach = useMemo(() => profile?.skillsKnow ?? [], [profile])
  const skillsIwant = useMemo(() => profile?.skillsWant ?? [], [profile])

  const triggerEditPhoto = () => {
    fileInputRef.current?.click()
  }

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const allowed = ['image/jpeg', 'image/jpg', 'image/png']
    if (!allowed.includes(file.type)) {
      // eslint-disable-next-line no-alert
      alert('Please upload a JPG or PNG image.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoCropSrc(reader.result)
        setIsEditingPhoto(true)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleCropSave = useCallback(
    (croppedDataUrl: string) => {
      if (!profile) return
      setProfile({ ...profile, photo: croppedDataUrl })
      setPhotoCropSrc(null)
      setIsEditingPhoto(false)
    },
    [profile, setProfile],
  )

  const handleCropCancel = useCallback(() => {
    setPhotoCropSrc(null)
    setIsEditingPhoto(false)
  }, [])

  return (
    <main className="screen">
      <header className="header" style={{ gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="button secondary" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <div>
            <h1 className="title">My Profile</h1>
            <p className="subtitle">Manage your skills and privacy settings.</p>
          </div>
        </div>
      </header>

      <section className="card">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div
            style={{
              position: 'relative',
              width: 72,
              height: 72,
              borderRadius: 18,
              background: '#e3e3e3',
              border: '1px solid #c2c2c2',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {profile?.photo ? (
              <img
                src={profile.photo}
                alt="Profile"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <span style={{ color: '#777', fontSize: '0.8rem' }}>Photo</span>
            )}
            <button
              className="button secondary"
              style={{
                position: 'absolute',
                right: -2,
                bottom: -2,
                width: 28,
                height: 28,
                borderRadius: '50%',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onClick={triggerEditPhoto}
            >
              ✏️
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg"
              onChange={handlePhotoUpload}
              style={{ display: 'none' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>{profile?.fullName || 'Unnamed'}</div>
            <div style={{ fontSize: '0.85rem', color: '#555', marginTop: 4 }}>
              {profile?.language ? `Language: ${profile.language}` : 'No language set'}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#555', marginTop: 2 }}>
              {profile?.experience ? `Experience: ${profile.experience}` : 'No experience set'}
            </div>
          </div>
        </div>
      </section>

      {isEditingPhoto && photoCropSrc ? (
        <ProfileImageEditor
          imageSrc={photoCropSrc}
          onCancel={handleCropCancel}
          onSave={handleCropSave}
        />
      ) : null}

      <section className="card">
        <h2 className="card-title">Skills I Teach</h2>
        <div className="tag-row">
          {skillsIteach.length === 0 ? (
            <div className="card-text" style={{ color: '#777' }}>
              No skills saved yet.
            </div>
          ) : (
            skillsIteach.map((skill) => (
              <div key={skill} className="tag selected">
                {skill}
              </div>
            ))
          )}
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Skills I Want To Learn</h2>
        <div className="tag-row">
          {skillsIwant.length === 0 ? (
            <div className="card-text" style={{ color: '#777' }}>
              No skills saved yet.
            </div>
          ) : (
            skillsIwant.map((skill) => (
              <div key={skill} className="tag selected">
                {skill}
              </div>
            ))
          )}
        </div>
      </section>

      <button className="button" onClick={() => navigate('/setup')}>
        Edit Profile
      </button>

      <p style={{ fontSize: '0.8rem', color: '#777', textAlign: 'center', marginTop: 12 }}>
        No personal details are shared unless you choose to share them in chat.
      </p>
    </main>
  )
}
