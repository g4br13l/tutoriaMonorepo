import type { LucideProps } from 'lucide-react'
import type { ForwardRefExoticComponent } from 'react'
import { ChartColumnBig, ListTree, Milestone, NotebookPen, Signpost, Star } from 'lucide-react'



type OrReadonlyT<T> = T | Readonly<T>

type NavItemT = {
  label: string
  url: string
  icon: ForwardRefExoticComponent<LucideProps> | undefined
}

type NavGroupT = {
  label: string
  items: OrReadonlyT<NavItemT[]>
  icon?: SVGAElement
}

type NavGroupLevelsT = {
  primaryMenu?: OrReadonlyT<NavGroupT[]>
  secondMenu?: OrReadonlyT<NavGroupT[]>
}

type NavMenuT = {
  allSize: {
    primary?: OrReadonlyT<NavGroupT[]>
    secondDesktop?: OrReadonlyT<NavGroupT[]>
    secondMobile?: OrReadonlyT<NavGroupT[]>
  }
  desktopSize?: NavGroupLevelsT
  mobileSize?: NavGroupLevelsT
}



export function appNavItems() {


  const navMenuAllSize = {
    primary: [
      {
        label: 'seu espaço',
        items: [
          {
            label: 'Continue',
            url: '/circuits',
            // url: '/circuits/continue/id',
            icon: Milestone,
          },
          {
            label: 'Fases',
            url: '/my-phases',
            icon: ListTree,
          },
          {
            label: 'Favoritos',
            url: '/my-favorites',
            icon: Star,
          },
          {
            label: 'Progresso',
            url: '/my-progress',
            icon: ChartColumnBig,
          },
        ],
      },
    ],
    secondMobile: [
      {
        label: 'encontre',
        items: [
          {
            label: 'Circuitos All',
            url: '/circuits/all',
            icon: Signpost,
          },
          {
            label: 'Concursos',
            url: '/publicExam',
            icon: NotebookPen,
          },
        ],
      },
    ],
  } as const satisfies Readonly<NavMenuT['allSize']>


  const navMenuDesktopSize = {
    primaryMenu: [
      ...navMenuAllSize.primary,
      ...navMenuAllSize.secondMobile,
    ],
  } as const satisfies Readonly<NavMenuT['desktopSize']>


  const navMenuMobileSize = {
    primaryMenu: navMenuAllSize.primary,
    secondMenu: navMenuAllSize.secondMobile,
  } as const satisfies Readonly<NavMenuT['mobileSize']>


  return { navMenuDesktopSize, navMenuMobileSize }
}

export type NavMenuDesktopT = ReturnType<typeof appNavItems>['navMenuDesktopSize']
export type NavMenuMobileT = ReturnType<typeof appNavItems>['navMenuMobileSize']

export type NavMenuDesktopItemsT = NavMenuDesktopT['primaryMenu'][number]['items']
export type NavMenuMobileItemsT = NavMenuMobileT['primaryMenu'][number]['items']

