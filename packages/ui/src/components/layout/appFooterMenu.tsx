'use server'

import type { ComponentProps } from 'react'
import type { NavMenuMobileItemsT } from './menubar/appNavItems'
import { getUrl } from '@repo/infra/shared'
import Link from 'next/link'
import { Fragment } from 'react/jsx-runtime'
import { Button, PlayButton } from '..'
import { cn } from '../../shared/utils/shadcnUtils'
import { appNavItems } from './menubar/appNavItems'



type FooterMenuItemPropsT = {
  item: NavMenuMobileItemsT[number]
}

export async function FooterMenuItem({ item: { label, url, icon: Icon } }: FooterMenuItemPropsT) {

  const { pathname } = await getUrl()
  const isActive = pathname.startsWith(url)

  return (

    <Button
      variant="ghost"
      size="icon"
      className={cn(isActive && 'text-sidebar-primary-foreground!')}
    >
      <Link href={url} className="f-col gap-y-1 ij-center">
        {Icon && <Icon className="min-w-5 min-h-5" />}
        <span className="font-light text-[0.72rem] tracking-[-0.015em]">{label}</span>
      </Link>
    </Button>

  )
}



export async function AppFooterMenu({ className, ...props }: ComponentProps<'div'>) {

  const primaryMenu = appNavItems().navMenuMobileSize.primaryMenu[0]
  const midFooterNavItems = Math.floor(primaryMenu.items.length / 2)

  return (

    <div
      className={cn(
        'right-0 bottom-0 left-0 fixed bg-sidebar border-t h-app-footer-h text-sidebar-foreground',
        className,
      )}
      {...props}
    >
      <div className="f-row justify-evenly items-start gap-2 px-2 py-1 h-full">

        {primaryMenu.items.map((item, idx) => (
          <Fragment key={item.label}>

            {idx === midFooterNavItems && (
              <PlayButton size="icon" className="rounded-full" />
            )}

            <FooterMenuItem item={item} />

          </Fragment>
        ))}

      </div>
    </div>

  )
}
