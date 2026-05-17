interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = { sm: '1rem', md: '1.5rem', lg: '2.5rem' }

export function Spinner({ size = 'md' }: SpinnerProps) {
  const dim = sizeMap[size]

  return (
    <div style={{
      width: dim,
      height: dim,
      border: '3px solid #e2e8f0',
      borderTopColor: '#2563eb',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
    }} />
  )
}