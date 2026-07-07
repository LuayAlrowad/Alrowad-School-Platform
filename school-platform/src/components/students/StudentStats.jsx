export default function StudentStats({
  totalStudents = 0,
  paidStudents = 0,
  remainingStudents = 0,
  gradesCount = 0,
}) {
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
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "25px",
      }}
    >
      {cards.map((card, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            borderRadius: "18px",
            padding: "20px",
            boxShadow: "0 5px 15px rgba(0,0,0,.08)",
            borderTop: `5px solid ${card.color}`,
          }}
        >
          <div
            style={{
              fontSize: "40px",
              marginBottom: "10px",
            }}
          >
            {card.icon}
          </div>

          <div
            style={{
              color: "#777",
              fontSize: "15px",
            }}
          >
            {card.title}
          </div>

          <h2
            style={{
              margin: "10px 0 0",
              color: card.color,
              fontSize: "32px",
            }}
          >
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}