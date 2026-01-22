import type { Hook } from '@hono/zod-openapi'
import type { ContentfulStatusCode } from 'hono/utils/http-status'
import { httpCodes } from '../../../../../core/src/models/http/httpCodes.model'



/*
(alias) type Hook<T$1, E$1 extends Env, P$1 extends string, R$1> = (result: {
    target: keyof ValidationTargets;
} & ({
    success: true;
    data: T$1;
} | {
    success: false;
    error: ZodError;
}), c: Context<E$1, P$1>) => R$1
import Hook
*/


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const defaultErrorHook: Hook<any, any, any, any> = (result, c) => {
  if (!result.success) {
    return c.json(
      {
        success: result.success,
        error: {
          name: result.error.name,
          issues: result.error.issues,
        },
      },
      httpCodes.UNPROCESSABLE_ENTITY as ContentfulStatusCode, // UNPROCESSABLE_ENTITY,
    )
  }
}

