import type { AppHandlerFnT, AppRouteT } from './httpServer.port'



export function httpRoute() {

  function get(path: string, fn: AppHandlerFnT): AppRouteT {
    return { method: 'get', path, fn }
  }

  function post(path: string, fn: AppHandlerFnT): AppRouteT {
    return { method: 'post', path, fn }
  }

  function put(path: string, fn: AppHandlerFnT): AppRouteT {
    return { method: 'put', path, fn }
  }

  function patch(path: string, fn: AppHandlerFnT): AppRouteT {
    return { method: 'patch', path, fn }
  }

  function del(path: string, fn: AppHandlerFnT): AppRouteT {
    return { method: 'delete', path, fn }
  }

  return { get, post, put, patch, del }
}

export type HttpRouteReturnT = ReturnType<typeof httpRoute>
