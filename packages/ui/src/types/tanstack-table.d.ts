/* eslint-disable ts/consistent-type-definitions, unused-imports/no-unused-vars */
import type { RowData } from '@tanstack/react-table'
import type { FormatterT } from '../components/ui/dataTable/dataTable'



declare module '@tanstack/react-table' {
  interface ColumnDefBase<TData extends RowData, TValue = unknown> {
    formatter?: FormatterT
  }
}
