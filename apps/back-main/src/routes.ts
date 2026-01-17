import { httpRoute, type AppRouteT } from '@repo/infra-back/all'



const route = httpRoute()


export const appRoutes: AppRouteT[] = [

  route.get('/', ({ res }) => {
    return res.text('Hello Hono!')
  }),

  route.get('/users/:id', ({ req, res }) => {
    const userId = req.param('id')
    return res.json({ userId })
  }),

  route.get('/error', () => {
    throw new Error('Error')
  }),

]
