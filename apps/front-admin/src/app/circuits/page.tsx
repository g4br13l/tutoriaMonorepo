import { AppPage } from '@repo/ui/components'
import { circuitsData } from './_ui/circuitsData'
import { CircuitsTable } from './_ui/circuitsTable'



export default async function CircuitsPage() {

  const circuits = circuitsData().getAll()


  return (

    <AppPage title="Todos os circuitos">

      <CircuitsTable data={circuits} />

    </AppPage>

  )
}
