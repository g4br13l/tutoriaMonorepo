import type { ComponentProps } from 'react'
import { Play } from 'lucide-react'
import { Button } from '../base/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '../base/tooltip'



export function PlayButton({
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
          variant={(variant) ?? 'default'}
          size={size ?? 'icon'}
          {...props}
        >
          <Play />
        </Button>

      </TooltipTrigger>
      <TooltipContent>
        iniciar
      </TooltipContent>
    </Tooltip>

  )
}
