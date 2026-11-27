export default function TableBlock({ block }) {
  const { headers, rows } = block;

  if (!headers || !rows) return null;

  return (
    <div className="mt-4 mb-24 overflow-x-auto">
      <table className="min-w-full overflow-hidden rounded-lg border border-neutral-700 bg-neutral-900">
        <thead className="bg-neutral-800">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="border-b border-orange-800/30 px-4 py-3 text-left text-sm font-semibold text-orange-200"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-t border-neutral-700 even:bg-neutral-800/50"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-3 text-sm text-neutral-300"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
