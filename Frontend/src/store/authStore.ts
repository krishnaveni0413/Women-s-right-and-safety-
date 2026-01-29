import { create } from 'zustand'

export interface EmergencyContact {
  id: string
  name: string
  phone: string
  relation: string
}

interface User {
  id: string
  email: string
  name: string
  phone: string
  emergencyContacts: EmergencyContact[]
  role: 'user' | 'admin' | 'ngo'
  isLocationSharingEnabled: boolean
}

interface AuthStore {
  user: User | null
  token: string | null
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (user: User) => void
  addEmergencyContact: (contact: EmergencyContact) => void
  removeEmergencyContact: (id: string) => void
}

const useAuthStore = create<AuthStore>((set, get) => ({
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  token: localStorage.getItem('token'),
  login: (user: User, token: string) => {
    localStorage.setItem('user', JSON.stringify(user))
    localStorage.setItem('token', token)
    set({ user, token })
  },
  logout: () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    set({ user: null, token: null })
  },
  updateUser: (user: User) => {
    localStorage.setItem('user', JSON.stringify(user))
    set({ user })
  },
  addEmergencyContact: (contact: EmergencyContact) => {
    const currentUser = get().user
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        emergencyContacts: [...currentUser.emergencyContacts, contact],
      }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      set({ user: updatedUser })
    }
  },
  removeEmergencyContact: (id: string) => {
    const currentUser = get().user
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        emergencyContacts: currentUser.emergencyContacts.filter((c) => c.id !== id),
      }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      set({ user: updatedUser })
    }
  },
}))

export default useAuthStore
