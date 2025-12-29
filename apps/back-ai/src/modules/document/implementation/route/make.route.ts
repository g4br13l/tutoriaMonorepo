import type { HttpPortDefT } from '../../../../shared/infra/http/models/http.portDef'
import { documentRoute } from './hono/document.route'



export const documentRouteMaker: HttpPortDefT = () => ({

  make: documentRoute(),
})
