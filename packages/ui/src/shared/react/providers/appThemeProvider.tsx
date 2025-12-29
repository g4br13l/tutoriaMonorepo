'use client'

import type { ComponentProps } from 'react'
import { ThemeProvider } from 'next-themes'



type ThemeProviderPropsT = ComponentProps<typeof ThemeProvider>

export function AppThemeProvider({
  children,
  ...props
}: ThemeProviderPropsT) {

  return (

    <ThemeProvider {...props}>
      {children}
    </ThemeProvider>

  )
}

