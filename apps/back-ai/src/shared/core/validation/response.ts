/* eslint-disable antfu/top-level-function */
import type { ErrorBT, ErrorT, MinErrorBT } from './errorTypes'
import { imt } from '../immutability/immutable'
import { makeBtError } from './errorTypes'



export type ErrorFreeT<T> = {
  [K in keyof T]: Exclude<T[K], ErrorT | ErrorT[] | ErrorBT | ErrorBT[]>
}

export type OkResT<T = unknown> = Readonly<{
  isOk: true
  value: ErrorFreeT<T>
}>

export type ErrResT<E extends ErrorBT[] = ErrorBT[]> = Readonly<{
  isOk: false
  value: E
}>

export type OkOrErrAsyncT<OkT> = Promise<OkResT<OkT> | ErrResT>


export const makeOkRes = <O>(okRes: O): OkResT<O> => (
  imt({ isOk: true, value: okRes }) as OkResT<O>
)

export const makeErrRes = (errors: [{ tag: string } & MinErrorBT]) => (
  errors.map(err => makeBtError(err.tag, err))
)

/* export const makeErrRes = <E extends ErrorBT[]>(errs: E) => (
  imt({ isOk: false, value: errs }) as ErrResT
) */

