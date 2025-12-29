import { AppPage, Button } from '@repo/ui/components'



export default function HomePage() {

  return (

    <AppPage title="Home Page">

      <Button variant="outline">
        test
      </Button>

      <div className="border-2 border-amber-900 w-20 h-20">
        Div test
      </div>

    </AppPage>

  )
}
