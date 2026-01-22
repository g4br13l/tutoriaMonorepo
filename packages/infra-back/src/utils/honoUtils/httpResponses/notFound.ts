import type { NotFoundHandler } from 'hono'
import type { ContentfulStatusCode } from 'hono/utils/http-status'
import { httpCodes } from '../../../../../core/src/models/http/httpCodes.model'



const notFound: NotFoundHandler = (c) => {
  return c.json({
    message: `${httpCodes.NOT_FOUND} - ${c.req.path}`,
  }, httpCodes.NOT_FOUND as ContentfulStatusCode)
}

export default notFound
