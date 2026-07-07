import { useState, useEffect } from "react";
import StudentReport from "./StudentReport";
import FeesReport from "./FeesReport";
export default function Reports() {
  const [students, setStudents] = useState([]);
  const [payments, setPayments] = useState([]);
  const [showStudentsReport, setShowStudentsReport] = useState(false);
  const [showFeesReport, setShowFeesReport] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
    const fees = JSON.parse(localStorage.getItem("fees")) || [];
setPayments(fees);
  }, []);

  return (
    <div style={{ padding: "25px" }}>
      <h2>📄 التقارير</h2>

      <button
        onClick={() => setShowStudentsReport(!showStudentsReport)}
        style={{
          margin: "10px",
          padding: "12px 20px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        👩‍🎓 تقرير الطالبات
      </button>

     <button
  onClick={() => setShowFeesReport(!showFeesReport)} 
  style={{
    margin: "10px",
    padding: "12px 20px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  💰 تقرير الأقساط
</button>

      <button style={{ margin: "10px" }}>
        📊 تقرير الدرجات
      </button>

      <button style={{ margin: "10px" }}>
        📅 تقرير الحضور
      </button>

      <button style={{ margin: "10px" }}>
        👩‍🏫 تقرير المدرسات
      </button>

      {showStudentsReport && (
  <StudentReport students={students} />
)}
{showFeesReport && (
  <FeesReport
    students={students}
    payments={payments}
  />
)}
    </div>
  );
}
