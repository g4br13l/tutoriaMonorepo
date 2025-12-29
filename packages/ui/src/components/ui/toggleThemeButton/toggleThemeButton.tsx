'use client'

import type { ComponentProps } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '../../base/button'



export function ToggleThemeButton({ className, ...props }: ComponentProps<'button'>) {

  const { resolvedTheme, setTheme } = useTheme()
  const toggleTheme = (theme: string | undefined) => theme === 'dark' ? 'light' : 'dark'


  return (

    <Button
      variant="secondary"
      size="icon-sm"
      onClick={() => setTheme(toggleTheme(resolvedTheme))}
      className={className}
      {...props}
    >
      <Sun
        className="w-[1.2rem] h-[1.2rem] rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all"
      />
      <Moon
        className="absolute w-4 h-4 rotate-90 dark:rotate-0 scale-0 dark:scale-100 transition-all"
      />
    </Button>


  )
}
