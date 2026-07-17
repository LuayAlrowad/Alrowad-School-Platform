import { useEffect, useState } from "react";

export default function StudentStats({
  totalStudents = 0,
  paidStudents = 0,
  remainingStudents = 0,
  gradesCount = 0,
}) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cards = [
    {
      title: "عدد الطالبات",
      value: totalStudents,
      icon: "👩‍🎓",
      color: "#E91E63",
    },
    {
      title: "الأقساط المدفوعة",
      value: paidStudents,
      icon: "💰",
      color: "#4CAF50",
    },
    {
      title: "الأقساط المتبقية",
      value: remainingStudents,
      icon: "⚠️",
      color: "#FF9800",
    },
    {
      title: "المراحل الدراسية",
      value: gradesCount,
      icon: "🏫",
      color: "#3F51B5",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(auto-fit,minmax(220px,1fr))",
        gap: isMobile ? "10px" : "20px",
        marginBottom: isMobile ? "15px" : "25px",
      }}
    >
      {cards.map((card, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            borderRadius: isMobile ? "14px" : "18px",
            padding: isMobile ? "12px" : "20px",
            boxShadow: "0 5px 15px rgba(0,0,0,.08)",
            borderTop: `5px solid ${card.color}`,
          }}
        >
          <div
            style={{
              fontSize: isMobile ? "28px" : "40px",
              marginBottom: isMobile ? "5px" : "10px",
            }}
          >
            {card.icon}
          </div>

          <div
            style={{
              color: "#777",
              fontSize: isMobile ? "12px" : "15px",
            }}
          >
            {card.title}
          </div>

          <h2
            style={{
              margin: isMobile ? "5px 0 0" : "10px 0 0",
              color: card.color,
              fontSize: isMobile ? "22px" : "32px",
            }}
          >
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}