'use client'

import type { RefObject } from 'react'
import * as React from 'react'



function brakePoints() {

  const breakpoints = {
    '3xs': 256,
    '2xs': 288,
    'xs': 320,
    'sm': 384,
    'md': 448,
    'lg': 512,
    'xl': 576,
    '2xl': 672,
    '3xl': 768,
    '4xl': 896,
    '5xl': 1024,
    '6xl': 1152,
    '7xl': 1280,
  } as const

  type BreakpointT = keyof typeof breakpoints

  function getSize(sizeName: BreakpointT) {

    return breakpoints[sizeName]
  }

  return { sizes: breakpoints, getSize }
}


export type SizesT = ReturnType<typeof brakePoints>['sizes']
export type BreakPointT = keyof SizesT



export function useIsViewportInSize(sizeName: BreakPointT) {

  const [isInSize, setIsInSize] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {

    const size = brakePoints().getSize(sizeName)
    const mql = window.matchMedia(`(max-width: ${size - 1}px)`)

    const onChange = () => {

      const windowWidth = window.innerWidth
      setIsInSize(windowWidth < size)
    }

    // Set initial value
    onChange()

    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [sizeName])

  // Returns false during SSR and first render (before useEffect runs)
  return !!isInSize
}



export function useIsElementInSize(sizeName: BreakPointT, divRef: RefObject<Element | null>) {

  const [
    isWithinBreakpoint,
    setIsWithinBreakpoint,
  ] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {

    if (!divRef.current) return
    const size = brakePoints().getSize(sizeName)

    const resizeObserver = new ResizeObserver(([elSize]) => {

      const elWidth = elSize?.contentRect.width
      setIsWithinBreakpoint(elWidth !== undefined && elWidth < size)
    })

    resizeObserver.observe(divRef.current)
    return () => resizeObserver.disconnect()
  }, [])

  return isWithinBreakpoint
}


const smBrakePoint = 768

export function useIsMobile() {

  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {

    const mql = window.matchMedia(`(max-width: ${smBrakePoint - 1}px)`)
    const onChange = () => {

      setIsMobile(window.innerWidth < smBrakePoint)
    }
    mql.addEventListener('change', onChange)
    setIsMobile(window.innerWidth < smBrakePoint)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return !!isMobile
}
