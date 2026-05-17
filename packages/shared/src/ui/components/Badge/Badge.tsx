type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
}

const colorMap: Record<BadgeVariant, string> = {
  success: '#dcfce7|#166534',
  warning: '#fef9c3|#854d0e',
  error: '#fee2e2|#991b1b',
  info: '#dbeafe|#1e40af',
  neutral: '#f1f5f9|#475569',
}

export function Badge({ variant = 'neutral', children }: BadgeProps) {
  const [bg, color] = colorMap[variant].split('|')

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0.2rem 0.6rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: 600,
      backgroundColor: bg,
      color,
    }}>
      {children}
    </span>
  )
}