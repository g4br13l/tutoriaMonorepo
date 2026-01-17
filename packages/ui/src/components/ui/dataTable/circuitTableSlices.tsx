'use client'

import type { CircuitT } from '@repo/core/domain'
import type { Row } from '@tanstack/react-table'
import type { ComponentProps, ReactNode } from 'react'
import type { CustomColumnDefT } from '../..'
import { currencyFormat } from '@repo/infra/shared'
import { Library, ListTree, UsersRound, Wallet } from 'lucide-react'
import { Badge, FavoriteButton } from '../..'
import { cn } from '../../../shared/utils/shadcnUtils'
import { PlayButton } from '../../single/playButton'
import { StatusBadge } from '../../single/statusBadge'



type CircuitBadgePropsT = {
  children: ReactNode
}

function CircuitBadge({ children }: CircuitBadgePropsT) {

  return (
    <Badge variant="ghost" className="p-0">
      {children}
    </Badge>
  )
}



export type CircuitTbBodyPropsT<TValue> = {
  rows: Row<CircuitT>[]
  cols: CustomColumnDefT<CircuitT, TValue>[]
} & ComponentProps<'div'>


export function CircuitTableBody<TValue>({
  rows,
  cols,
  className,
  ...props
}: CircuitTbBodyPropsT<TValue>) {

  return (

    <div
      className={cn('f-col @container gap-1 overflow-hidden', className)}
      data-slot="table-body"
      {...props}
    >
      {rows.length
        ? (
            rows.map((row) => {

              const circuit = row.original

              return (

                <div
                  key={row.id}
                  className={cn(
                    'f-row flex-wrap justify-between gap-y-4 bg-back-secondary px-4 sm:px-6 py-5 border-0 rounded-md w-full',
                    className,
                  )}
                  {...props}
                >

                  <div className="@min-[825px]:f-col hidden w-60 min-w-60">
                    <span>{circuit.publicExam}</span>
                    <strong>{circuit.title}</strong>
                  </div>

                  <div className="@max-[825px]:f-col hidden w-full">
                    <div className="f-row justify-between">
                      <span>{circuit.publicExam}</span>
                      <StatusBadge
                        className="hidden @max-[825px]:flex"
                        circuitStatus={circuit.status}
                      />
                    </div>
                    <strong>{circuit.title}</strong>
                  </div>

                  <div className="f-col justify-center gap-1 w-33">
                    <CircuitBadge>
                      <UsersRound />
                      {circuit.roles} vagas
                    </CircuitBadge>
                    <CircuitBadge>
                      <Wallet />
                      {currencyFormat(circuit.salary)}
                    </CircuitBadge>
                  </div>

                  <div className="f-col justify-center gap-1 w-40">
                    <CircuitBadge>
                      <Library />
                      {circuit.subjects} disciplinas
                    </CircuitBadge>
                    <CircuitBadge>
                      <ListTree />
                      {circuit.phases} fases
                    </CircuitBadge>
                  </div>

                  <div className="f-col justify-center gap-1 w-34">
                    <StatusBadge
                      className="hidden @min-[825]:flex"
                      circuitStatus={circuit.status}
                    />
                    <CircuitBadge>
                      {circuit.questions} questões
                    </CircuitBadge>
                  </div>

                  <div className="f-row flex-1 sm:flex-none justify-end gap-4 sm:w-fit">
                    <FavoriteButton size="icon" />
                    <PlayButton variant="ghostPrimary" />
                  </div>

                </div>

              )
            })
          )
        : (
            <div className="min-h-24 text-center">
              Sem resultados.
            </div>
          )}
    </div>

  )
}

