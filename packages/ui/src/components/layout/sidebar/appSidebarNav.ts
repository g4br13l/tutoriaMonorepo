import type { LucideProps } from 'lucide-react'
import type { ForwardRefExoticComponent } from 'react'
import { ChartColumnBig, ListTree, Milestone, NotebookPen, Signpost, Star } from 'lucide-react'



type NavItemT = {
  title: string
  url: string
  icon: ForwardRefExoticComponent<LucideProps> | undefined
}

type NavLabelT = {
  label: string
  icon?: SVGAElement
  items: readonly NavItemT[]
}



export function appSidebarNav() {

  const navItems = [
    /* {
      title: 'Trilhas',
      url: '#',
      icon: Milestone,
    },
    {
      title: 'concursos',
      url: '#',
      icon: NotebookPen,
    }, */
    {
      label: 'encontre',
      items: [
        {
          title: 'Circuitos',
          url: '#',
          icon: Signpost,
        },
        {
          title: 'Concursos',
          url: '#',
          icon: NotebookPen,
        },
      ],
    },
    {
      label: 'seu espaço',
      items: [
        {
          title: 'Circuito',
          url: '#',
          icon: Milestone,
        },
        {
          title: 'Sessões',
          url: '#',
          icon: ListTree,
        },
        {
          title: 'Favoritos',
          url: '#',
          icon: Star,
        },
        {
          title: 'Progresso',
          url: '#',
          icon: ChartColumnBig,
        },
      ],
    },
  ] as const satisfies Readonly<NavLabelT[] | NavItemT[]>


  return { navItems }
}

export type NavGroupsT = ReturnType<typeof appSidebarNav>['navItems']
export type NavItemsT = NavGroupsT[number]['items']
