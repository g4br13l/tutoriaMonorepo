import type { ComponentProps } from 'react'
import { Bell } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage, Button, ToggleThemeButton } from '..'
import { cn } from '../../shared/utils/shadcnUtils'



type AppHeaderPropsT = {
  title?: string
} & ComponentProps<'head'>


export function AppHeader({ title, className, ...props }: AppHeaderPropsT) {

  return (

    <header
      className={cn('f-row justify-between items-center gap-4 py-2 w-full h-fit', className)}
      {...props}
    >

      <strong>{title}</strong>

      <div className="f-row gap-3">
        <ToggleThemeButton className="opacity-60 hover:opacity-100" />

        <Button
          variant="secondary"
          size="icon-sm"
          className="opacity-60 hover:opacity-100"
        >
          <Bell size="16" />
        </Button>

        <Avatar>
          <AvatarImage
            src="/avatar/avatarImg.png"
            alt="User avatar"
          />
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>

      </div>

    </header>

  )
}
