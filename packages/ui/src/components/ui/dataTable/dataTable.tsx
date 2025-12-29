'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../base/table'



type DataTablePropsT<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}


export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTablePropsT<TData, TValue>) {

  const tb = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  const tbRows = tb.getRowModel().rows


  return (

    <div className="border rounded-md overflow-hidden">

      <Table>

        <TableHeader>
          {tb.getHeaderGroups().map((hGroup) => (
            <TableRow key={hGroup.id}>
              {hGroup.headers.map((h) => (
                <TableHead key={h.id}>
                  {
                    h.isPlaceholder
                      ? null
                      : flexRender(h.column.columnDef.header, h.getContext())
                  }
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {tbRows.length
            ? (
                tbRows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                    {row.getVisibleCells().map((c) => (
                      <TableCell key={c.id}>
                        {flexRender(c.column.columnDef.cell, c.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )
            : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="min-h-24 text-center">
                    Sem resultados.
                  </TableCell>
                </TableRow>
              )}
        </TableBody>

      </Table>

    </div>

  )
}

