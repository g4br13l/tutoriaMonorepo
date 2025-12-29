/* eslint-disable antfu/top-level-function */
import type { BrandT } from './brandType'
import type { ErrResT } from './response'
import { imt } from '../immutability/immutable'



export type ErrorT = {
  type: 'ErrorT'
  layer?: 'domain' | 'application' | 'infra'
  name: string
  msg?: string
  stack?: string
}

// eslint-disable-next-line ts/no-explicit-any
export type ErrorBT<Tag extends string = any> = BrandT<ErrorT, 'ErrorT', Tag>


export type MinErrorBT
  = Omit<ErrorT, 'type' | 'name' | 'msg'>
    & Partial<Pick<ErrorT, 'name' | 'msg'>>



export const makeBtError
  = <Tag extends string>(tag: Tag, err: MinErrorBT): ErrorBT<Tag> => {

    return imt({
      type: 'ErrorT',
      layer: err.layer,
      name: err.name ?? '',
      msg: err.msg ?? '',
      stack: err.stack,
      _brand: 'ErrorT',
      _tag: tag,
    })
  }


export const isError = <E extends ErrorBT | ErrorBT[]>(obj: unknown | E): obj is E => (
  typeof obj === 'object'
  && obj !== null
  && '_brand' in obj
  && obj._brand === 'ErrorT'
)


export const isErrRes = <E extends ErrorBT[]>(obj: unknown | E): obj is ErrResT<E> => (
  typeof obj === 'object'
  && obj !== null
  && 'isOk' in obj
  && obj.isOk === false
  && 'value' in obj
  && isError(obj.value)
)


