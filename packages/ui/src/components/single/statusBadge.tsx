import type { CircuitStatusT } from '@repo/core/domain'
import type { ComponentProps } from 'react'
import { cn } from '../../shared/utils/shadcnUtils'
import { Badge } from '../base/badge'



type StatusBadgePropsT = {
  circuitStatus: CircuitStatusT
} & ComponentProps<typeof Badge>


export function StatusBadge({ circuitStatus, className, ...props }: StatusBadgePropsT) {

  return (

    <Badge
      variant="ghost"
      className={cn('flex gap-x-1 p-0', className)}
      {...props}
    >
      <div className="rounded-full bg-ring/50 w-3 h-3"></div>
      {circuitStatus.label}
    </Badge>

  )
}
