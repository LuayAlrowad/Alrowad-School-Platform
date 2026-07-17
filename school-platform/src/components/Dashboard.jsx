import { useEffect, useState } from "react";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [schoolName, setSchoolName] = useState("منصة الرواد");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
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
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);

    const loadData = () => {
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

      setSchoolName(settings.schoolName || "منصة الرواد");
    };

    loadData();
    window.addEventListener("focus", loadData);

    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("ar-IQ"));
    }, 1000);

    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", loadData);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const totalFees = students.reduce(
    (sum, student) => sum + Number(student.fees || 0),
    0
  );

  const totalPaid = payments.reduce(
    (sum, payment) => sum + Number(payment.payment || 0),
    0
  );

  const remaining = Math.max(0, totalFees - totalPaid);

  return (
    <div
      style={{
        padding: isMobile ? "12px 8px" : "25px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "5px", fontSize: isMobile ? "22px" : "32px" }}>
        🏫 لوحة التحكم
      </h1>

      <h3
        style={{
          color: "#2563eb",
          marginTop: 0,
          marginBottom: isMobile ? "14px" : "25px",
        }}
      >
        {schoolName}
      </h3>

      <div
        style={{
          background: "#ffffff",
          padding: isMobile ? "12px" : "18px",
          borderRadius: "12px",
          marginBottom: isMobile ? "14px" : "25px",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
        }}
      >
<h2 style={{ fontSize: isMobile ? "18px" : "24px" }}>{greeting}، الإدارة</h2>
        <p>📅 تاريخ اليوم: {today}</p>

        <h3 style={{ color: "#2563eb" }}>
          🕒 {time}
        </h3>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            isMobile ? "1fr" : "repeat(auto-fit, minmax(260px, 1fr))",
          gap: isMobile ? "10px" : "20px",
        }}
      >
        <Card
          title="🎓 الطالبات"
          value={students.length}
          color="#2563eb"
          compact={isMobile}
        />

        <Card
          title="👩‍🏫 المدرسات"
          value={teachers.length}
          color="#9333ea"
          compact={isMobile}
        />

        <Card
          title="💰 المدفوع"
          value={`${totalPaid.toLocaleString()} د.ع`}
          color="#16a34a"
          compact={isMobile}
        />

        <Card
          title="💵 المتبقي"
          value={`${remaining.toLocaleString()} د.ع`}
          color="#dc2626"
          compact={isMobile}
        />

        <Card
          title="📋 إجمالي الأقساط"
          value={`${totalFees.toLocaleString()} د.ع`}
          color="#0f766e"
          compact={isMobile}
        />

        <Card
          title="📅 الدفعات"
          value={payments.length}
          color="#ea580c"
          compact={isMobile}
        />
      </div>
    </div>
  );
}

function Card({ title, value, color, compact }) {
  return (
    <div
      style={{
        background: "#ffffff",
        borderLeft: `6px solid ${color}`,
        borderRadius: "12px",
        padding: compact ? "12px" : "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,.10)",
      }}
    >
      <h3 style={{ margin: compact ? "0 0 6px" : undefined, fontSize: compact ? "16px" : undefined }}>{title}</h3>
      <h1 style={{ color, margin: compact ? 0 : undefined, fontSize: compact ? "24px" : undefined }}>{value}</h1>
    </div>
  );
}
