export default function GradesTable({
  title = "📚 درجات الطالبة",
  columns = [],
  rows = [],
}) {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "15px",
        padding: "20px",
        boxShadow: "0 6px 18px rgba(0,0,0,.08)",
      }}
    >
      <h3
        style={{
          marginTop: 0,
          color: "#1e3a8a",
          textAlign: "center",
        }}
      >
        {title}
      </h3>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
          }}
        >
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} style={thStyle}>
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={Math.max(columns.length, 1)}
                  style={emptyStyle}
                >
                  لا توجد درجات لعرضها
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr key={row.id || row.subject || index}>
                  {columns.map((column) => (
                    <td key={column.key} style={tdStyle}>
                      {row[column.key] ?? "-"}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  padding: "12px",
  background: "#E91E63",
  color: "#ffffff",
  border: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};

const tdStyle = {
  padding: "10px",
  border: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};

const emptyStyle = {
  padding: "25px",
  color: "#64748b",
  textAlign: "center",
};
