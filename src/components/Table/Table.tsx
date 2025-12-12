import { ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => ReactNode;
  width?: string;
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  className?: string;
}

export function Table<T extends Record<string, any>>({
  data,
  columns,
  striped = false,
  hoverable = true,
  bordered = false,
  className,
}: TableProps<T>) {
  return (
    <div className="w-full overflow-x-auto">
      <table
        className={cn(
          "w-full text-left",
          bordered && "border border-gray-200",
          className
        )}
      >
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className="px-4 py-3 text-sm font-semibold text-gray-700"
                style={{ width: column.width }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((item, rowIndex) => (
            <tr
              key={rowIndex}
              className={cn(
                striped && rowIndex % 2 === 0 && "bg-gray-50",
                hoverable && "hover:bg-gray-100 transition-colors"
              )}
            >
              {columns.map((column, colIndex) => (
                <td key={colIndex} className="px-4 py-3 text-sm text-gray-900">
                  {column.render
                    ? column.render(item)
                    : String(item[column.key as keyof T] || "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">No data available</div>
      )}
    </div>
  );
}

Table.displayName = "Table";
