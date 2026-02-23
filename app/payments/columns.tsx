import { ColumnDef } from '@tanstack/react-table'

export const createColumns = (data: any[]): ColumnDef<any>[] => {
  if (!data || data.length === 0) return []

  return Object.keys(data[0]).map((key) => ({
    accessorKey: key,
    header: key,
  }))
}
