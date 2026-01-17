import type { ComponentProps } from 'react'
import { Star } from 'lucide-react'
import { Button } from '../base/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '../base/tooltip'



export function FavoriteButton({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Button>) {

  return (

    <Tooltip>

      <TooltipTrigger asChild>
        <Button
          className={className}
          variant={variant || 'ghost'}
          size={size || 'icon'}
          {...props}
        >
          <Star size="18" />
        </Button>
      </TooltipTrigger>

      <TooltipContent>
        favoritar
      </TooltipContent>

    </Tooltip>

  )
}
