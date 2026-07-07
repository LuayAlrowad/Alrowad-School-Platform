export default function Dashboard() {
  return (
    <div
      style={{
        padding: "25px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "25px" }}>🏫 لوحة التحكم</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}
      >
        <Card title="👩‍🎓 الطالبات" value="0" color="#2563eb" />
        <Card title="💰 الأقساط" value="0 د.ع" color="#16a34a" />
        <Card title="📅 الحضور" value="0" color="#ea580c" />
        <Card title="👩‍🏫 المدرسات" value="0" color="#9333ea" />
      </div>
    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: "#ffffff",
        borderLeft: `6px solid ${color}`,
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h3>{title}</h3>
      <h1 style={{ color }}>{value}</h1>
    </div>
  );
}