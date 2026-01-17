import type { Cell, Column, ColumnDef, HeaderGroup, Row } from '@tanstack/react-table'
import type { ComponentProps } from 'react'
import type { FilterColsT } from '../..'
import { currencyFormat } from '@repo/infra/shared'
import { flexRender } from '@tanstack/react-table'
import { Input, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../..'
import { cn } from '../../../shared/utils/shadcnUtils'



type DataTbHeaderPropsT<TData> = {
  headerGroup: HeaderGroup<TData>[]
} & ComponentProps<'thead'>


export function DataTbHeader<TData>({
  headerGroup,
  className,
  ...props
}: DataTbHeaderPropsT<TData>) {

  return (

    <TableHeader className={className} {...props}>
      {headerGroup.map((hGroup) => (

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

  )
}



type DataTbBodyPropsT<TData, TValue> = {
  rows: Row<TData>[]
  cols: ColumnDef<TData, TValue>[]
} & ComponentProps<typeof TableBody>


export function DataTbBody<TData, TValue>({
  rows,
  cols,
  className,
  ...props
}: DataTbBodyPropsT<TData, TValue>) {


  function applyFormatter(cell: Cell<TData, unknown>): React.ReactNode {

    const cellValue = cell.getValue()
    const formatter = cell.column.columnDef.formatter

    function orFlexRender<T>(
      test: boolean,
      value: T,
      fn: (v: T) => React.ReactNode,
    ): React.ReactNode {

      if (value)

        return test
          ? fn(value)
          : flexRender(cell.column.columnDef.cell, cell.getContext())
    }

    switch (formatter) {
      case 'currency':
        return orFlexRender(
          typeof cellValue === 'string' || typeof cellValue === 'number',
          cellValue as string | number,
          currencyFormat,
        )
      case 'objLabel':
        return orFlexRender(
          cellValue !== null && typeof cellValue === 'object' && 'label' in cellValue,
          cellValue as { label: string },
          (v) => v.label,
        )
      default:
        return flexRender(cell.column.columnDef.cell, cell.getContext())
    }
  }


  return (

    <TableBody className={className} {...props}>
      {rows.length
        ? (
            rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                {row.getVisibleCells().map((c) => (
                  <TableCell key={c.id}>
                    {applyFormatter(c)}
                  </TableCell>
                ),
                )}
              </TableRow>
            ),
            )
          )
        : (
            <TableRow>
              <TableCell colSpan={cols.length} className="min-h-24 text-center">
                Sem resultados.
              </TableCell>
            </TableRow>
          )}
    </TableBody>

  )
}



type DataTbFiltersPropsT<TData> = {
  col: Column<TData, unknown>
  filterCol: FilterColsT<TData>[number]
} & ComponentProps<'input'>


export function DataTbFilters<TData>({
  col,
  filterCol,
  placeholder,
  className,
  ...props
}: DataTbFiltersPropsT<TData>) {

  return (

    <Input
      key={filterCol.toString()}
      placeholder={placeholder ? `Filtre por ${placeholder}...` : 'Filtre...'}
      value={(col.getFilterValue() as string) ?? ''}
      onChange={(e) => col.setFilterValue(e.target.value)}
      className={cn('', className)}
      {...props}
    />


  )
}
