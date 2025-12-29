import { Hono } from 'hono'



export function documentRoute() {

  const app = new Hono()

    .get('/', (c) => {

      return c.json({ message: 'hello' })
    })

  return app
}


// export type AppType = typeof app



