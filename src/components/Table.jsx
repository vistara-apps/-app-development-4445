import React from 'react'

const Table = ({ variant = 'data', columns = [], data = [], onRowClick }) => {
  const baseClasses = "bg-dark-surface border border-dark-border rounded-lg overflow-hidden"
  
  return (
    <div className={baseClasses}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-dark-border">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-xs font-medium text-dark-muted uppercase tracking-wider"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-border">
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`
                  hover:bg-dark-border transition-colors
                  ${onRowClick ? 'cursor-pointer' : ''}
                `}
                onClick={() => onRowClick && onRowClick(row)}
              >
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                    {column.render ? column.render(row[column.accessor], row) : (
                      <span className="text-sm text-dark-text">
                        {row[column.accessor]}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {data.length === 0 && (
        <div className="p-6 text-center text-dark-muted">
          No data available
        </div>
      )}
    </div>
  )
}

export default Table