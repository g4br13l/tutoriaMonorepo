'use server'

import type { NextRequest } from 'next/server'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'



export async function makeUrlMiddleware(request: NextRequest) {

  const res = NextResponse.next()
  const { href, origin, pathname, search } = request.nextUrl
  res.headers.set('x-url', request.url)
  res.headers.set('x-base-url', origin)
  res.headers.set('x-pathname', pathname)
  res.headers.set('x-search-params', search)
  res.headers.set('x-full-url', href)
  return res
}


export async function getUrl() {

  const header = await headers()

  return {
    baseUrl: header.get('x-base-url') ?? '',
    pathname: header.get('x-pathname') ?? '',
    searchParams: header.get('x-search-params') ?? '',
    fullUrl: header.get('x-full-url') ?? '',
  }
}
