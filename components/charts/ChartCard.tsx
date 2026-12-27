import type { ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  table: { headers: string[]; rows: { key: string | number; cells: string[] }[] };
  children: ReactNode;
};

export function ChartCard({ title, description, table, children }: Props) {
  return (
    <section className="min-w-0 rounded-xl border border-line bg-surface p-5">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-0.5 text-sm text-muted">{description}</p>
      <div className="mt-4">{children}</div>
      <details className="mt-3 text-sm">
        <summary className="w-fit cursor-pointer text-muted">표로 보기</summary>
        <div className="mt-2 max-h-64 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <thead className="sticky top-0 bg-surface text-muted">
              <tr>
                {table.headers.map((header) => (
                  <th key={header} scope="col" className="py-1.5 pr-3 font-medium">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.key} className="border-t border-line">
                  {row.cells.map((cell, index) => (
                    <td key={table.headers[index]} className="py-1.5 pr-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

export function ChartTooltip({ value, label }: { value: string; label: string }) {
  return (
    <div className="max-w-56 rounded-lg border border-line bg-surface px-3 py-2 text-sm shadow-md">
      <p className="font-semibold">{value}</p>
      <p className="text-muted">{label}</p>
    </div>
  );
}
