export default function ReportHeader() {
  return (
    <div
      style={{
        background: "#fff7fb",
        border: "3px solid #d4af37",
        borderRadius: "18px",
        padding: "25px",
        marginBottom: "25px",
        textAlign: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          fontSize: "42px",
          marginBottom: "10px",
        }}
      >
        👑
      </div>

      <h1
        style={{
          color: "#c2185b",
          margin: 0,
          fontSize: "34px",
        }}
      >
        ثانوية الرواد الأهلية للبنات
      </h1>

      <h3
        style={{
          color: "#666",
          marginTop: "12px",
          fontWeight: "normal",
        }}
      >
        بالعلم نرتقي... وبالأخلاق نبني المستقبل.
      </h3>

      <hr
        style={{
          margin: "20px 0",
          border: "1px solid #d4af37",
        }}
      />

      <h2
        style={{
          color: "#880e4f",
          margin: 0,
        }}
      >
        كشف درجات الطالبة
      </h2>
    </div>
  );
}