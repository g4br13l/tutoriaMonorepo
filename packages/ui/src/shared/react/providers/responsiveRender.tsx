'use client'

import type { ReactNode } from 'react'
import type { BreakPointT } from '../hooks/useResponsive'
import { useIsViewportInSize } from '../hooks/useResponsive'



type ResponsiveRenderPropsT = {
  breakpoint: BreakPointT
  children: ReactNode
}

export function ResponsiveRender({ breakpoint, children }: ResponsiveRenderPropsT) {

  const isWithinBreakpoint = useIsViewportInSize(breakpoint)
  if (!isWithinBreakpoint) return null

  return children
}
