import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { clearProfile as clearSavedProfile, loadProfile as loadSavedProfile, saveProfile as saveProfileToStorage } from '../utils/profile'
import type { Profile } from '../utils/profile'

type ProfileContextValue = {
  profile: Profile | null
  setProfile: (profile: Profile) => void
  clearProfile: () => void
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<Profile | null>(null)

  useEffect(() => {
    const stored = loadSavedProfile()
    setProfileState(stored)
  }, [])

  const setProfile = (next: Profile) => {
    saveProfileToStorage(next)
    setProfileState(next)
  }

  const clearProfile = () => {
    clearSavedProfile()
    setProfileState(null)
  }

  const value = useMemo(() => ({ profile, setProfile, clearProfile }), [profile])

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
