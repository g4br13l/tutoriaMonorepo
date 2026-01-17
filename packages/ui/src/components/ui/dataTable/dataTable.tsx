'use client'

import type { CircuitT } from '@repo/core/domain'
import type { ColumnDef, ColumnFiltersState, PaginationState, Row } from '@tanstack/react-table'
import type { CircuitTableBody } from './circuitTableSlices'
import { getCoreRowModel, getFilteredRowModel, getPaginationRowModel, useReactTable } from '@tanstack/react-table'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Button, Table } from '../..'
import { DataTbBody, DataTbFilters, DataTbHeader } from './dataTableSlices'



export type FormatterT = 'currency' | 'number' | 'objLabel'
export type FilterColsT<TData> = (keyof TData)[] | 'all'

export type CustomColumnDefT<TData, TValue> = ColumnDef<TData, TValue> & {
  formatter?: FormatterT
}


type DataTablePropsT<TData, TValue> = {
  columns: CustomColumnDefT<TData, TValue>[]
  data: TData[]
  isPaginated?: boolean
  perPage?: number
  filterCols?: FilterColsT<TData>
  body?: typeof CircuitTableBody<TValue> | undefined
  children?: typeof CircuitTableBody<TValue> | undefined
}


// Overload functions
export function DataTable<TValue>(
  props: DataTablePropsT<CircuitT, TValue> & { body: typeof CircuitTableBody<TValue> },
): React.JSX.Element

export function DataTable<TData, TValue>(
  props: DataTablePropsT<TData, TValue> & { body?: undefined },
): React.JSX.Element



export function DataTable<TData, TValue>({
  columns,
  data,
  body: Body,
  isPaginated = false,
  perPage,
  filterCols,
}: DataTablePropsT<TData, TValue>) {


  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: perPage ?? 10,
  })

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])


  isPaginated = !!(isPaginated || perPage)

  const optional: Partial<typeof useReactTable> = isPaginated && {
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
  }


  const tb = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    ...optional,
    state: {
      pagination,
      columnFilters,
    },
  })

  const tbRows = tb.getRowModel().rows


  return (

    <div className="f-col @container/table gap-4">

      <div className="f-row flex-wrap gap-x-4 gap-y-4 md:gap-x-8">
        {filterCols && filterCols !== 'all' && filterCols.map((fCol) => {

          const col = tb.getColumn(fCol as string)
          if (col) return (
            <DataTbFilters
              className="flex flex-1 min-w-3xs"
              key={col.id}
              col={col}
              filterCol={fCol}
              placeholder={col.columnDef.header?.toString().toLocaleLowerCase()}
            />
          )
          else return null
        })}
      </div>

      {Body !== undefined
        ? (
            <Body
              rows={tbRows as unknown as Row<CircuitT>[]}
              cols={columns as unknown as ColumnDef<CircuitT, unknown>[]}
            />
          )
        : (
            <div className="border rounded-md overflow-hidden">
              <Table>
                <DataTbHeader headerGroup={tb.getHeaderGroups()} />
                <DataTbBody rows={tbRows} cols={columns} />
              </Table>
            </div>
          )}


      {isPaginated && (
        <div className="flex justify-end items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => tb.previousPage()}
            disabled={!tb.getCanPreviousPage()}
          >
            <ChevronLeft size="18" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => tb.nextPage()}
            disabled={!tb.getCanNextPage()}
          >
            <ChevronRight size="18" />
          </Button>
        </div>
      )}

    </div>

  )
}

