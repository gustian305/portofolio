interface Column<T> {
  key: string
  title: string
  render?: (item: T) => React.ReactNode
}

interface Props<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  emptyText?: string
}

function Table<T>({ data, columns, loading, emptyText }: Props<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left border-b">
            {columns.map((col) => (
              <th key={col.key} className="py-2">
                {col.title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-4">
                Loading...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-4">
                {emptyText || 'No data'}
              </td>
            </tr>
          ) : (
            data.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                {columns.map((col) => (
                  <td key={col.key} className="py-3">
                    {col.render ? col.render(item) : (item as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table