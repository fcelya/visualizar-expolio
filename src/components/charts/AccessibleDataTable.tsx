import type { ReactNode } from 'react';

interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => ReactNode;
}

interface AccessibleDataTableProps<T extends Record<string, unknown>> {
  caption: string;
  columns: Column<T>[];
  data: T[];
  id?: string;
}

export function AccessibleDataTable<T extends Record<string, unknown>>({
  caption,
  columns,
  data,
  id = 'data-table',
}: AccessibleDataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table id={id} className="w-full min-w-[320px] border-collapse text-sm">
        <caption className="mb-3 text-left text-base font-semibold text-foreground">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-border">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                className="px-3 py-2 text-left font-medium text-muted"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b border-border/60">
              {columns.map((col) => (
                <td key={String(col.key)} className="px-3 py-2 text-foreground">
                  {col.render
                    ? col.render(row)
                    : String(row[col.key as keyof T] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
