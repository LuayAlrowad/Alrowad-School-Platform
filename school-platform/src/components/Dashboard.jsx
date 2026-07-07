import { useEffect, useState } from "react";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [schoolName, setSchoolName] = useState("منصة الرواد");
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("ar-IQ")
  );

  const today = new Date().toLocaleDateString("ar-IQ");
  const hour = new Date().getHours();

  let greeting = "👋 أهلاً بك";

  if (hour < 12) {
    greeting = "🌞 صباح الخير";
  } else if (hour < 17) {
    greeting = "☀️ نهارك سعيد";
  } else if (hour < 20) {
    greeting = "🌇 مساء الخير";
  } else {
    greeting = "🌙 مساء الخير";
  }

  useEffect(() => {
    setStudents(
      JSON.parse(localStorage.getItem("students")) || []
    );

    setTeachers(
      JSON.parse(localStorage.getItem("teachers")) || []
    );

    setPayments(
      JSON.parse(localStorage.getItem("fees")) || []
    );

    const settings =
      JSON.parse(localStorage.getItem("settings")) || {};

    if (settings.schoolName) {
      setSchoolName(settings.schoolName);
    }

    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("ar-IQ"));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const totalPaid = payments.reduce(
    (sum, p) => sum + Number(p.payment || 0),
    0
  );
  const totalFees = JSON.parse(localStorage.getItem("students") || "[]")
  .reduce((sum, s) => sum + Number(s.fees || 0), 0);

const remaining = totalFees - totalPaid;
    return (
    <div
      style={{
        padding: "25px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "5px" }}>🏫 لوحة التحكم</h1>

      <h3
        style={{
          color: "#2563eb",
          marginTop: 0,
          marginBottom: "25px",
        }}
      >
        {schoolName}
      </h3>

      <div
        style={{
          background: "#ffffff",
          padding: "18px",
          borderRadius: "12px",
          marginBottom: "25px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <h2>{greeting}، الإدارة</h2>

        <p>📅 تاريخ اليوم: {today}</p>

        <h3 style={{ color: "#2563eb" }}>
          🕒 {time}
        </h3>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "20px",
        }}
      >
        <Card
          title="🎓 الطالبات"
          value={students.length}
          color="#2563eb"
        />

        <Card
          title="👩‍🏫 المدرسات"
          value={teachers.length}
          color="#9333ea"
        />

        <Card
  title="💰 المدفوع"
  value={`${totalPaid.toLocaleString()} د.ع`}
  color="#16a34a"
/>
<Card
  title="💵 المتبقي"
  value={`${remaining.toLocaleString()} د.ع`}
  color="#dc2626"
/>
<Card
  title="📋 إجمالي الأقساط"
  value={`${totalFees.toLocaleString()} د.ع`}
  color="#0f766e"
/>

        <Card
          title="📅 الدفعات"
          value={payments.length}
          color="#ea580c"
        />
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
        boxShadow: "0 4px 15px rgba(0,0,0,0.10)",
      }}
    >
      <h3>{title}</h3>
      <h1 style={{ color }}>{value}</h1>
    </div>
  );
}