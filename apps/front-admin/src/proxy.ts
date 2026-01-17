import type { NextRequest } from 'next/server'
import { makeUrlMiddleware } from '@repo/infra/shared'



export function proxy(request: NextRequest) {

  // console.log('middleware executed')
  return makeUrlMiddleware(request)
}

