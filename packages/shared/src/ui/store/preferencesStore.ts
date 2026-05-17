import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

interface PreferencesStore {
  sidebarCollapsed: boolean
  pageSize: number
  toggleSidebar: () => void
  setPageSize: (size: number) => void
}

export const usePreferencesStore = create<PreferencesStore>()(
  devtools(
    persist(
      (set) => ({
        sidebarCollapsed: false,
        pageSize: 10,

        toggleSidebar: () =>
          set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }), false, 'prefs/toggleSidebar'),

        setPageSize: (size) =>
          set({ pageSize: size }, false, 'prefs/setPageSize'),
      }),
      { name: 'backoffice-preferences' }
    ),
    { name: 'PreferencesStore' }
  )
)