'use client'

import type { ReactNode } from 'react'
import type { NavMenuDesktopItemsT } from './appNavItems'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Tooltip, TooltipContent, TooltipTrigger } from '../..'
import { cn } from '../../../shared/utils/shadcnUtils'
import { Logo } from '../../base/logo'
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarTrigger, useSidebar } from '../../base/sidebar'
import { appNavItems } from './appNavItems'



type SidebarItemPropsT = {
  isOpened: boolean
  item: NavMenuDesktopItemsT[number]
  badge?: ReactNode
}

function SidebarItem({ isOpened, item, badge }: SidebarItemPropsT) {

  const { label, url, icon: Icon } = item
  const isActive = usePathname().startsWith(url)

  return (

    <SidebarMenuItem>

      <SidebarMenuButton asChild isActive={isActive}>
        {isOpened
          ? (
              <Link href={url} className="f-row-1 gap-3 px-4 py-5!">
                {Icon && (<Icon className="min-w-4.5 min-h-4.5" />)}
                <span>{item.label}</span>
              </Link>
            )
          : (
              <Link href={url} className="f-row-1 ij-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    {Icon && (<Icon className="min-w-5 min-h-5" />)}
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <span>{label}</span>
                  </TooltipContent>
                </Tooltip>
              </Link>
            )}
      </SidebarMenuButton>

      {badge && (
        <SidebarMenuBadge>{badge}</SidebarMenuBadge>
      )}

    </SidebarMenuItem>
  )
}



export function AppSidebar() {

  const primaryNavMenu = appNavItems().navMenuDesktopSize.primaryMenu
  const { open: isOpened } = useSidebar()


  return (

    <Sidebar variant="sidebar" collapsible="icon">

      <SidebarHeader>
        <SidebarMenu>

          <SidebarMenuItem className="f-row-center justify-between gap-4">

            <div className="flex flex-row items-center sidebar-collapsed:my-3">
              <Logo full={isOpened} />
            </div>

            <SidebarTrigger
              data-slot="menu-trigger-button"
              className={cn(
                'hidden md:sidebar-expanded:flex',
              )}
            />

          </SidebarMenuItem>

        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>

        {primaryNavMenu.map((group) => (
          <SidebarGroup key={group.label}>

            <SidebarGroupLabel>
              {group.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarItem key={item.label} isOpened={isOpened} item={item} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>

          </SidebarGroup>
        ))}

      </SidebarContent>

    </Sidebar>

  )
}
