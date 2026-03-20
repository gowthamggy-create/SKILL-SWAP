/**
 * Tiny helper for storing the user profile in localStorage.
 * This is used for the wireframe flow and is not meant to be secure.
 */
export type Profile = {
  id: string
  fullName: string
  language: string
  skillsKnow: string[]
  skillsWant: string[]
  experience: string
  interests: string[]
  bio: string
  photo?: string // base64 data URL stored in localStorage
}

const STORAGE_KEY = 'skillSwapProfile'

export function saveProfile(profile: Profile) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}

export function loadProfile(): Profile | null {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as Profile
  } catch {
    return null
  }
}

export function clearProfile() {
  window.localStorage.removeItem(STORAGE_KEY)
}
