import type { ErrorHandler } from 'hono'
import type { ContentfulStatusCode } from 'hono/utils/http-status'
import { httpCodes } from '../../../../../core/src/models/http/httpCodes.model'



export const onError: ErrorHandler = (err, c) => {
  const currentStatus = 'status' in err
    ? err.status
    : c.newResponse(null).status
  const statusCode = currentStatus !== httpCodes.OK
    ? (currentStatus as ContentfulStatusCode)
    : httpCodes.INTERNAL_SERVER_ERROR
  const env = c.env?.NODE_ENV || process.env?.NODE_ENV
  return c.json(
    {
      message: err.message,

      stack: env === 'production'
        ? undefined
        : err.stack,
    },
    statusCode as ContentfulStatusCode,
  )
}
