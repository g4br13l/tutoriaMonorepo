import type { ComponentProps } from 'react'
import { AppHeader } from './appHeader'



type AppPagePropsT = {
  title?: string
} & ComponentProps<'div'>

export function AppPage({ title, children, ...props }: AppPagePropsT) {

  return (

    <main
      className="f-col items-center gap-8 px-8 w-full h-dvh"
      {...props}
    >

      <AppHeader title={title} />

      {children}

    </main>

  )
}
