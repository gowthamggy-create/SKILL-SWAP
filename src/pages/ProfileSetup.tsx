import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../context/ProfileContext'
import type { Profile } from '../utils/profile'
import ProfileImageEditor from '../components/ProfileImageEditor'

const LANGUAGES = [
  'English',
  'Tamil',
  'Hindi',
  'French',
  'Spanish',
  'German',
  'Japanese',
  'Korean',
  'Chinese',
  'Arabic',
  'Portuguese',
  'Italian',
]
const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced']
const SKILLS = ['UI/UX', 'Branding', 'Illustration', 'Motion', 'Product Design', 'Graphic Design', '3D']

/**
 * Profile setup screen where the user provides their baseline data.
 * This can also be used as an edit profile screen.
 */
export default function ProfileSetup() {
  const navigate = useNavigate()
  const { profile: existingProfile, setProfile } = useProfile()

  const [profile, setProfileState] = useState<Profile>({
    id: 'me',
    fullName: '',
    language: LANGUAGES[0],
    skillsKnow: [],
    skillsWant: [],
    experience: EXPERIENCE_LEVELS[0],
    interests: [],
    bio: '',
    photo: '',
  })
  const [photoCropSrc, setPhotoCropSrc] = useState<string | null>(null)
  const [isEditingPhoto, setIsEditingPhoto] = useState(false)

  useEffect(() => {
    if (existingProfile) {
      setProfileState(existingProfile)
    }
  }, [existingProfile])

  const isEditing = Boolean(existingProfile)

  const toggleList = (key: 'skillsKnow' | 'skillsWant' | 'interests', value: string) => {
    setProfileState((prev) => {
      const list = prev[key]
      const next = list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
      return { ...prev, [key]: next }
    })
  }

  const initialProfileRef = useRef<Profile>(existingProfile ?? profile)

  useEffect(() => {
    if (existingProfile) {
      initialProfileRef.current = existingProfile
    }
  }, [existingProfile])

  const hasUnsavedChanges = useMemo(() => {
    const base = existingProfile ?? initialProfileRef.current
    return JSON.stringify(profile) !== JSON.stringify(base)
  }, [profile, existingProfile])

  const canSubmit = useMemo(
    () => profile.fullName.trim().length > 0 && profile.skillsKnow.length > 0 && profile.skillsWant.length > 0,
    [profile],
  )

  const handleComplete = () => {
    if (!canSubmit) return
    setProfile(profile)
    navigate('/home')
  }

  const handleCancel = () => {
    if (hasUnsavedChanges) {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to leave?')
      if (!confirmed) return
    }
    // Revert any edits in the local state
    if (existingProfile) {
      setProfileState(existingProfile)
    }
    navigate('/profile')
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
      setProfileState((prev) => ({ ...prev, photo: croppedDataUrl }))
      setPhotoCropSrc(null)
      setIsEditingPhoto(false)
    },
    [setProfileState],
  )

  const handleCropCancel = useCallback(() => {
    setPhotoCropSrc(null)
    setIsEditingPhoto(false)
  }, [])

  return (
    <main className="screen">
      <header className="header">
        <h1 className="title">{isEditing ? 'Edit Profile' : 'Profile setup'}</h1>
        <p className="subtitle">Tell us a little about yourself. This stays private.</p>
      </header>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
        <section className="card" style={{ alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: 18,
                background: '#e3e3e3',
                border: '1px solid #c2c2c2',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {profile.photo ? (
                <img src={profile.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ color: '#777', fontSize: '0.8rem' }}>Photo</span>
              )}
            </div>

            <label className="button secondary" style={{ cursor: 'pointer', padding: '8px 10px' }}>
              Upload photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </section>

        {isEditingPhoto && photoCropSrc ? (
          <ProfileImageEditor
            imageSrc={photoCropSrc}
            onCancel={handleCropCancel}
            onSave={handleCropSave}
          />
        ) : null}

        <label>
          <div style={{ fontSize: '0.85rem', color: '#555', marginBottom: 6 }}>Full Name</div>
          <input
            className="input"
            value={profile.fullName}
            onChange={(event) => setProfileState((prev) => ({ ...prev, fullName: event.target.value }))}
            placeholder="Your name"
          />
        </label>

        <label>
          <div style={{ fontSize: '0.85rem', color: '#555', marginBottom: 6 }}>Preferred Language</div>
          <select
            className="input"
            value={profile.language}
            onChange={(event) => setProfileState((prev) => ({ ...prev, language: event.target.value }))}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </label>

        <section className="card">
          <div className="card-title">Skills I Know</div>
          <div className="tag-row">
            {SKILLS.map((skill) => (
              <div
                key={skill}
                className={profile.skillsKnow.includes(skill) ? 'tag selected' : 'tag'}
                onClick={() => toggleList('skillsKnow', skill)}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="card-title">Skills I Want To Learn</div>
          <div className="tag-row">
            {SKILLS.map((skill) => (
              <div
                key={skill}
                className={profile.skillsWant.includes(skill) ? 'tag selected' : 'tag'}
                onClick={() => toggleList('skillsWant', skill)}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <label>
          <div style={{ fontSize: '0.85rem', color: '#555', marginBottom: 6 }}>Experience Level</div>
          <select
            className="input"
            value={profile.experience}
            onChange={(event) => setProfileState((prev) => ({ ...prev, experience: event.target.value }))}
          >
            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>

        <section className="card">
          <div className="card-title">Design Interests</div>
          <div className="tag-row">
            {SKILLS.map((skill) => (
              <div
                key={skill}
                className={profile.interests.includes(skill) ? 'tag selected' : 'tag'}
                onClick={() => toggleList('interests', skill)}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <label>
          <div style={{ fontSize: '0.85rem', color: '#555', marginBottom: 6 }}>Short Bio</div>
          <textarea
            className="input"
            style={{ minHeight: 100, resize: 'vertical' }}
            value={profile.bio}
            onChange={(event) => setProfileState((prev) => ({ ...prev, bio: event.target.value }))}
            placeholder="Tell others a little about how you like to learn and teach."
          />
        </label>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <button className="button secondary" onClick={handleCancel}>
          Cancel
        </button>
        <button className="button" disabled={!canSubmit} onClick={handleComplete}>
          {isEditing ? 'Save changes' : 'Complete Profile'}
        </button>
      </div>
    </main>
  )
}
