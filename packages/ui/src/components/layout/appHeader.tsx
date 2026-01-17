import type { ComponentProps } from 'react'
import { Bell } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage, Button, SidebarTrigger, ToggleThemeButton } from '..'
import { cn } from '../../shared/utils/shadcnUtils'



type AppHeaderPropsT = {
  title?: string
} & ComponentProps<'header'>


export function AppHeader({ title, className, ...props }: AppHeaderPropsT) {

  return (

    <header
      className={cn(
        'f-row top-0 z-20 fixed flex items-center bg-background h-app-header-h transition-[left,width] duration-200 ease-in-out',
        // Desktop sidebar expanded
        'md:left-(--sidebar-width) md:w-[calc(100%-var(--sidebar-width))]',
        // Desktop sidebar collapsed
        'md:sidebar-collapsed:left-(--sidebar-width-icon) md:sidebar-collapsed:w-[calc(100%-var(--sidebar-width-icon))]',
        // Mobile (full width)
        'left-0 w-full',
        className,
      )}
      {...props}
    >

      <SidebarTrigger
        data-slot="menu-trigger-button"
        className={cn(
          'hidden z-20 md:sidebar-collapsed:flex bg-sidebar! -mt-3 md:-mr-9 border-sidebar-border/50! border-l-0 rounded-l-none',
        )}
      />

      <div className="f-row flex-1 justify-between items-center py-2 box-x-space">

        <strong>{title}</strong>

        <div className="f-row gap-3">
          <ToggleThemeButton />

          <Button
            variant="ghost"
            size="icon-sm"
          >
            <Bell />
          </Button>

          <Avatar>
            <AvatarImage
              src="/avatar/avatarImg.png"
              alt="User avatar"
            />
            <AvatarFallback>AV</AvatarFallback>
          </Avatar>

        </div>

      </div>

    </header>

  )
}
