import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message?: string
  duration?: number
}

interface NotificationStore {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
  clearAll: () => void
}

export const useNotificationStore = create<NotificationStore>()(
  devtools(
    (set) => ({
      notifications: [],

      addNotification: (notification) => {
        const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2)}`
        const fullNotification: Notification = { ...notification, id }

        set(
          (state) => ({ notifications: [...state.notifications, fullNotification] }),
          false,
          'notifications/add'
        )

        if (notification.duration !== 0) {
          setTimeout(() => {
            set(
              (state) => ({ notifications: state.notifications.filter((n) => n.id !== id) }),
              false,
              'notifications/autoRemove'
            )
          }, notification.duration ?? 4000)
        }
      },

      removeNotification: (id) =>
        set(
          (state) => ({ notifications: state.notifications.filter((n) => n.id !== id) }),
          false,
          'notifications/remove'
        ),

      clearAll: () => set({ notifications: [] }, false, 'notifications/clearAll'),
    }),
    { name: 'NotificationStore' }
  )
)