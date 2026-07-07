import { useState, useEffect } from "react";
import HalfYearTable from "./HalfYearTable";
import { subjectsByGrade } from "./grades/Subjects";
export default function Grades() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  const student = students.find(
    (s) => String(s.id) === String(selectedStudent)
  );

  useEffect(() => {
    if (student) {
      setSelectedGrade(student.grade);
    } else {
      setSelectedGrade("");
    }
  }, [student]);

const key = Object.keys(subjectsByGrade).find(
  k => k.trim() === String(selectedGrade).trim()
);

const subjects = subjectsByGrade[key] || [];


const [grades, setGrades] = useState(() => {
  return JSON.parse(localStorage.getItem("grades")) || {};
});
useEffect(() => {
  const loadGrades = () => {
    setGrades(
      JSON.parse(localStorage.getItem("grades")) || {}
    );
  };

  loadGrades();

  window.addEventListener("focus", loadGrades);

  return () => {
    window.removeEventListener("focus", loadGrades);
  };
}, []);
const halfYearData = JSON.parse(
  localStorage.getItem("halfYearTable")
) || {};
console.log("selectedStudent =", selectedStudent);
console.log("keys =", Object.keys(halfYearData));
console.log("studentData =", halfYearData[selectedStudent]);
console.log(halfYearData);
useEffect(() => {
  localStorage.setItem("grades", JSON.stringify(grades));
}, [grades]);
const [activeTab, setActiveTab] = useState("half");
return (
 
    <div
  style={{
    padding: "25px",
    background: "#f8fafc",
    minHeight: "100vh",
  }}
>
  <div
    style={{
      background: "#fff",
      borderRadius: "18px",
      padding: "20px 25px",
      boxShadow: "0 8px 25px rgba(0,0,0,.08)",
      marginBottom: "20px",
    }}
  >
    <h1
      style={{
        margin: 0,
        color: "#1e3a8a",
        fontSize: "32px",
        fontWeight: "bold",
      }}
    >
      📚 إدارة الدرجات
    </h1>

    <p
      style={{
        marginTop: "8px",
        color: "#64748b",
        fontSize: "16px",
      }}
    >
      نظام إدارة درجات طالبات ثانوية الرواد الأهلية للبنات
    </p>
  </div>
  <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "15px",
    marginBottom: "20px",
  }}
>
  <div
    style={{
      background: "#ffffff",
      borderRadius: "16px",
      padding: "18px",
      boxShadow: "0 6px 18px rgba(0,0,0,.08)",
    }}
  >
    <div style={{ color: "#64748b", fontSize: "14px" }}>
      👩 الطالبة
    </div>

    <div
      style={{
        marginTop: "10px",
        fontSize: "20px",
        fontWeight: "bold",
        color: "#1e293b",
      }}
    >
      {student?.name || "-"}
    </div>
  </div>

  <div
    style={{
      background: "#ffffff",
      borderRadius: "16px",
      padding: "18px",
      boxShadow: "0 6px 18px rgba(0,0,0,.08)",
    }}
  >
    <div style={{ color: "#64748b", fontSize: "14px" }}>
      🎓 المرحلة
    </div>

    <div
      style={{
        marginTop: "10px",
        fontSize: "20px",
        fontWeight: "bold",
        color: "#2563eb",
      }}
    >
      {selectedGrade || "-"}
    </div>
  </div>

  <div
    style={{
      background: "#ffffff",
      borderRadius: "16px",
      padding: "18px",
      boxShadow: "0 6px 18px rgba(0,0,0,.08)",
    }}
  >
    <div style={{ color: "#64748b", fontSize: "14px" }}>
      📚 عدد المواد
    </div>

    <div
      style={{
        marginTop: "10px",
        fontSize: "20px",
        fontWeight: "bold",
        color: "#16a34a",
      }}
    >
      {subjects.length}
    </div>
  </div>
</div>
<div
  style={{
    display: "flex",
    gap: "10px",
    margin: "20px 0",
  }}
>
  <button
    onClick={() => setActiveTab("half")}
    style={{
      padding: "10px 20px",
      background: activeTab === "half" ? "#2563eb" : "#ddd",
      color: activeTab === "half" ? "#fff" : "#000",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    📘 نصف السنة
  </button>

  <button
    onClick={() => setActiveTab("final")}
    style={{
      padding: "10px 20px",
      background: activeTab === "final" ? "#16a34a" : "#ddd",
      color: activeTab === "final" ? "#fff" : "#000",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    📗 نهاية السنة
  </button>

  <button
    onClick={() => setActiveTab("report")}
    style={{
      padding: "10px 20px",
      background: activeTab === "report" ? "#9333ea" : "#ddd",
      color: activeTab === "report" ? "#fff" : "#000",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    📄 تقرير الطالبة
  </button>
</div>
      <select
        value={selectedStudent}
        onChange={(e) => setSelectedStudent(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="">اختر الطالبة</option>

        {students.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <h3>
        المرحلة:
        <span style={{ color: "#2563eb" }}>
          {" "}
          {selectedGrade || "-"}
        </span>
      </h3>
      <hr />

<h3>نتيجة الطالبة النهائية</h3>

<table

  border="1"
  cellPadding="8"
  style={{
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center",
    marginTop: "20px",
  }}
>
  <thead>
    <tr>
      <th>المادة</th>
      <th>نصف السنة</th>
      <th>السعي السنوي</th>
      <th>الامتحان النهائي</th>
      <th>الدرجة النهائية</th>
      <th>القرار</th>
    </tr>
  </thead>

  <tbody>
    {subjects.map((subject) => (
      <tr key={subject}>
        <td>{subject}</td>

   <td>
  <b>
    {grades[selectedStudent]?.[subject]?.half || "-"}
  </b>
</td>

        <td>
          <input
  type="number"
  min="0"
  max="100"
  style={{ width: "70px" }}
  value={grades[selectedStudent]?.[subject]?.year || ""}
  onChange={(e) => {
    const value = e.target.value;

    setGrades((prev) => ({
      ...prev,
      [selectedStudent]: {
        ...prev[selectedStudent],
        [subject]: {
          ...prev[selectedStudent]?.[subject],
          year: value,
        },
      },
    }));
  }}
/>
        </td>

        <td>
          <input
  type="number"
  min="0"
  max="100"
  style={{ width: "70px" }}
  value={grades[selectedStudent]?.[subject]?.final || ""}
  onChange={(e) => {
    const value = e.target.value;

    setGrades((prev) => ({
      ...prev,
      [selectedStudent]: {
        ...prev[selectedStudent],
        [subject]: {
          ...prev[selectedStudent]?.[subject],
          final: value,
        },
      },
    }));
  }}
/>
        </td>

        <td
  style={{
    fontWeight: "bold",
    color: "#2563eb",
  }}
>
  {(() => {
  const year = Number(
  grades[selectedStudent]?.[subject]?.year || 0
);

const final = Number(
  grades[selectedStudent]?.[subject]?.final || 0
);

const result = ((year * 0.4) + (final * 0.6)).toFixed(2);

return result;
})()}
</td>
      </tr>
    ))}
  </tbody>
</table>
{activeTab === "half" &&
selectedStudent && (
  <HalfYearTable
    studentId={selectedStudent}
    subjects={subjects}
  />
)}
 
    </div>
  );

}