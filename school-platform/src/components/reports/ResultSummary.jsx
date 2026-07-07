export default function ResultSummary() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      {/* المعدل العام */}

      <div
        style={{
          background: "#fff7fb",
          border: "2px solid #d4af37",
          borderRadius: "18px",
          padding: "25px",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            color: "#c2185b",
            marginBottom: "20px",
          }}
        >
          📊 المعدل العام
        </h3>

        <h1
          style={{
            color: "#2e7d32",
            margin: 0,
            fontSize: "42px",
          }}
        >
          91
        </h1>
      </div>

      {/* التقدير */}

      <div
        style={{
          background: "#fff7fb",
          border: "2px solid #d4af37",
          borderRadius: "18px",
          padding: "25px",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            color: "#c2185b",
            marginBottom: "20px",
          }}
        >
          🏆 التقدير
        </h3>

        <h2
          style={{
            color: "#d4af37",
            margin: 0,
          }}
        >
          امتياز
        </h2>
      </div>

      {/* القرار */}

      <div
        style={{
          background: "#fff7fb",
          border: "2px solid #d4af37",
          borderRadius: "18px",
          padding: "25px",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            color: "#c2185b",
            marginBottom: "20px",
          }}
        >
          👑 القرار
        </h3>

        <h2
          style={{
            color: "#2e7d32",
            margin: 0,
          }}
        >
          ناجحة
        </h2>
      </div>
    </div>
  );
}