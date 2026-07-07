export default function Sidebar({ setPage }) {
  return (
    <div
      style={{
        width: "250px",
        background: "#1e40af",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h2>🏫 منصة الرواد</h2>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "30px" }}>
        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("dashboard")}
        >
          🏠 الرئيسية
        </li>

        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("students")}
        >
          👩‍🎓 الطالبات
        </li>

        <li style={{ marginBottom: "10px" }}>💰 الأقساط</li>
        <li style={{ marginBottom: "10px" }}>📅 الحضور</li>
        <li style={{ marginBottom: "10px" }}>📚 الدرجات</li>
        <li style={{ marginBottom: "10px" }}>👩‍🏫 المدرسات</li>
        <li>⚙️ الإعدادات</li>
      </ul>
    </div>
  );
}