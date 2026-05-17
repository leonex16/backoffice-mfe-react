import { useNotificationStore } from '../../store/notificationStore'
import type { Notification } from '../../store/notificationStore'

const colorMap: Record<Notification['type'], { bg: string; border: string; icon: string }> = {
  success: { bg: '#f0fdf4', border: '#86efac', icon: '\u2713' },
  error: { bg: '#fef2f2', border: '#fca5a5', icon: '\u2717' },
  warning: { bg: '#fffbeb', border: '#fcd34d', icon: '\u26a0' },
  info: { bg: '#eff6ff', border: '#93c5fd', icon: '\u0069' },
}

function ToastItem({ notification }: { notification: Notification }) {
  const { removeNotification } = useNotificationStore()
  const colors = colorMap[notification.type]

  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '0.75rem',
      padding: '0.875rem 1rem',
      borderRadius: '0.5rem',
      border: `1px solid ${colors.border}`,
      backgroundColor: colors.bg,
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      minWidth: '300px',
      maxWidth: '400px',
    }}>
      <span style={{ fontSize: '1rem', flexShrink: 0 }}>{colors.icon}</span>

      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontWeight: 600, fontSize: '0.875rem', color: '#111827' }}>
          {notification.title}
        </p>
        {notification.message && (
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: '#6b7280' }}>
            {notification.message}
          </p>
        )}
      </div>

      <button
        onClick={() => removeNotification(notification.id)}
        style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#9ca3af', padding: 0, flexShrink: 0 }}
      >
        ✕
      </button>
    </div>
  )
}

export function ToastContainer() {
  const { notifications } = useNotificationStore()

  if (notifications.length === 0) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      zIndex: 9999,
    }}>
      {notifications.map((n) => (
        <ToastItem key={n.id} notification={n} />
      ))}
    </div>
  )
}