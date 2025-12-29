'use client'

import type { ReactNode } from 'react'
import type { NavItemsT } from './appSidebarNav'
import Link from 'next/link'
import { Tooltip, TooltipContent, TooltipTrigger } from '../..'
import { cn } from '../../../shared/utils/shadcnUtils'
import { Logo } from '../../base/logo'
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarTrigger, useSidebar } from '../../base/sidebar'
import { appSidebarNav } from './appSidebarNav'



type SidebarItemPropsT = {
  isOpened: boolean
  item: NavItemsT[number]
  badge?: ReactNode
}

function SidebarItem({ isOpened, item, badge }: SidebarItemPropsT) {

  const { title, url, icon: Icon } = item

  return (

    <SidebarMenuItem>

      <SidebarMenuButton asChild>
        {isOpened
          ? (
              <Link href={url} className="f-row-1 gap-3 px-4">
                {Icon && (<Icon className="min-w-4.5 min-h-4.5" />)}
                <span>{item.title}</span>
              </Link>
            )
          : (
              <Link href={url} className="f-row-1 ij-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    {Icon && (<Icon className="min-w-5 min-h-5" />)}
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <span>{title}</span>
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

  const navItems = appSidebarNav().navItems
  const { open: isOpened } = useSidebar()


  return (

    <Sidebar variant="sidebar" collapsible="icon">

      <SidebarHeader>
        <SidebarMenu>

          <SidebarMenuItem className="f-row-center justify-between">

            <div className="flex flex-row items-center gap-2">
              <Logo full={isOpened} />
            </div>

            <SidebarTrigger
              className={cn(
                'hidden md:flex',
                !isOpened
                && 'md:-mr-9 bg-sidebar! rounded-l-none border-l-0 border-sidebar-border/50!',
              )}
            />

          </SidebarMenuItem>

        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>

        {navItems.map((group) => (
          <SidebarGroup key={group.label}>

            <SidebarGroupLabel>
              {group.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarItem key={item.title} isOpened={isOpened} item={item} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>

          </SidebarGroup>
        ))}

      </SidebarContent>

    </Sidebar>

  )
}
