import { Badge } from '@backoffice/shared'

export function UserStatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <Badge variant={isActive ? 'success' : 'neutral'}>
      {isActive ? 'Activo' : 'Inactivo'}
    </Badge>
  )
}
