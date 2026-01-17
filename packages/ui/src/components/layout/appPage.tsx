'use server'

import type { ComponentProps } from 'react'
import { AppFooterMenu } from './appFooterMenu'
import { AppHeader } from './appHeader'



type AppPagePropsT = {
  title?: string
} & ComponentProps<'div'>

export async function AppPage({ title, children, ...props }: AppPagePropsT) {


  return (

    <main
      className="f-col gap-8 mt-app-header-h mb-app-footer-h md:mb-0 pt-6 pb-12 w-full box-x-space"
      {...props}
    >

      <AppHeader title={title} />

      {children}

      <AppFooterMenu className="md:hidden" />

    </main>

  )
}
