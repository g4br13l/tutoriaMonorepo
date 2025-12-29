import type { ReactNode } from 'react'
import { AppSidebar, SidebarProvider } from '@repo/ui/components'
import { AppThemeProvider } from '@repo/ui/reactShared'
import { cookies } from 'next/headers'



type AppProvidersPropsT = {
  children: ReactNode
}

export async function AppProviders({ children }: AppProvidersPropsT) {

  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get('sidebar_state')?.value === 'true'

  return (

    <AppThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
    >
      <SidebarProvider defaultOpen={defaultOpen}>

        <AppSidebar />
        {children}

      </SidebarProvider>
    </AppThemeProvider>

  )
}
