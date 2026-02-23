import { createColumns } from './columns'
import { DataTable } from './data-table'

async function getData() {
  const res = await fetch('https://dummyjson.com/users?limit=50')

  const json = await res.json()
  const data = json.users || json
  return data.slice(0, 20)
}

export default async function DemoPage() {
  const data = await getData()
  const columns = createColumns(data)

  return <DataTable columns={columns} data={data} />
}
