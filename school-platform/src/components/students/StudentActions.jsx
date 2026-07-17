export default function StudentActions({
  onAdd,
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
        type="button"
        onClick={onAdd}
        style={button("#E91E63")}
      >
        ➕ إضافة طالبة
      </button>

      <button
        type="button"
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
