import { cn } from 'cn'
import { Badge } from '@/components/ui/badge'
import { CONDITION_META } from './inventory.constants'
import type { AssetCondition } from './inventory.types'

interface ConditionBadgeProps {
  condition: AssetCondition
}

const conditionSurfaceStyles: Record<AssetCondition, string> = {
  B: 'bg-status-good text-status-foreground',
  RR: 'bg-status-warn text-status-foreground',
  RB: 'bg-status-critical text-status-foreground',
}

export function ConditionBadge({ condition }: ConditionBadgeProps) {
  const meta = CONDITION_META[condition]
  return (
    <Badge
      variant="secondary"
      className={cn(
        'h-6 rounded-full border-0 px-2.5 text-xs font-medium',
        conditionSurfaceStyles[condition],
      )}
    >
      {meta.shortLabel}
    </Badge>
  )
}
