import { Badge } from '@backoffice/shared'
import type { UserRole } from '@backoffice/shared'

const roleConfig: Record<UserRole, { label: string; variant: 'info' | 'warning' | 'neutral' }> = {
  admin: { label: 'Admin', variant: 'info' },
  editor: { label: 'Editor', variant: 'warning' },
  viewer: { label: 'Viewer', variant: 'neutral' },
}

export function UserRoleBadge({ role }: { role: UserRole }) {
  const config = roleConfig[role]
  return <Badge variant={config.variant}>{config.label}</Badge>
}
