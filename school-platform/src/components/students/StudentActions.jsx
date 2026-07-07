export default function StudentActions({
  onAdd,
  onExport,
  onPrint,
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        justifyContent: "space-between",
        marginBottom: "25px",
        flexWrap: "wrap",
      }}
    >
      <button
        onClick={onAdd}
        style={button("#E91E63")}
      >
        ➕ إضافة طالبة
      </button>

      <button
        onClick={onExport}
        style={button("#3F51B5")}
      >
        📄 تصدير Excel
      </button>

      <button
        onClick={onPrint}
        style={button("#4CAF50")}
      >
        🖨️ طباعة القائمة
      </button>
    </div>
  );
}

function button(color) {
  return {
    background: color,
    color: "#fff",
    border: "none",
    padding: "12px 22px",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  };
}