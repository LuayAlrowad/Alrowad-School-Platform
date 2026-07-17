import { useEffect, useMemo, useState } from "react";
import HalfYearTable from "./HalfYearTable";
import FinalTable from "./FinalTable";
import StudentReport from "./StudentReport";
import { subjectsByGrade } from "./grades/Subjects";

const readObject = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
};

export default function Grades() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [activeTab, setActiveTab] = useState("half");
  const [halfYearData, setHalfYearData] = useState(() => readObject("halfYearTable"));
  const [finalData, setFinalData] = useState(() => readObject("finalTable"));

  useEffect(() => {
    const loadStudents = () => {
      try {
        const data = JSON.parse(localStorage.getItem("students") || "[]");
        setStudents(Array.isArray(data) ? data : []);
      } catch {
        setStudents([]);
      }
    };
    loadStudents();
    window.addEventListener("focus", loadStudents);
    return () => window.removeEventListener("focus", loadStudents);
  }, []);

  const student = students.find(
    (item) => String(item.id) === String(selectedStudent)
  );

  const selectedGrade = student?.grade || "";

  const subjects = useMemo(() => {
    const key = Object.keys(subjectsByGrade).find(
      (item) => item.trim() === String(selectedGrade).trim()
    );
    return key ? subjectsByGrade[key] || [] : [];
  }, [selectedGrade]);

  const halfYearRows = halfYearData[String(selectedStudent)] || [];
  const studentFinalData = finalData[String(selectedStudent)] || {};

  const saveHalfYearRows = (rows) => {
    const studentKey = String(selectedStudent);
    const updated = { ...halfYearData, [studentKey]: rows };
    setHalfYearData(updated);
    localStorage.setItem("halfYearTable", JSON.stringify(updated));
  };

  const saveFinalData = (subject, finalExam) => {
    const studentKey = String(selectedStudent);
    const updated = {
      ...finalData,
      [studentKey]: {
        ...(finalData[studentKey] || {}),
        [subject]: {
          ...(finalData[studentKey]?.[subject] || {}),
          finalExam,
        },
      },
    };
    setFinalData(updated);
    localStorage.setItem("finalTable", JSON.stringify(updated));
  };

  return (
    <div dir="rtl" style={{ padding: isMobile ? "12px 8px" : "25px", background: "#f8fafc", minHeight: "100vh", overflowX: "hidden" }}>
      <div style={{ background: "#fff", borderRadius: isMobile ? "14px" : "18px", padding: isMobile ? "14px" : "20px 25px", boxShadow: "0 8px 25px rgba(0,0,0,.08)", marginBottom: isMobile ? "12px" : "20px" }}>
        <h1 style={{ margin: 0, color: "#1e3a8a", fontSize: isMobile ? "21px" : "32px", fontWeight: "bold" }}>📚 إدارة الدرجات</h1>
        <p style={{ marginTop: "8px", marginBottom: 0, color: "#64748b", fontSize: isMobile ? "11px" : "16px" }}>
          نظام إدارة درجات طالبات ثانوية الرواد الأهلية للبنات
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: isMobile ? "6px" : "15px", marginBottom: isMobile ? "12px" : "20px" }}>
        <div style={cardStyleResponsive(isMobile)}><div style={cardLabelStyle}>👩 الطالبة</div><div style={cardValueStyle}>{student?.name || "-"}</div></div>
        <div style={cardStyleResponsive(isMobile)}><div style={cardLabelStyle}>🎓 المرحلة</div><div style={{ ...cardValueStyle, color: "#2563eb" }}>{selectedGrade || "-"}</div></div>
        <div style={cardStyleResponsive(isMobile)}><div style={cardLabelStyle}>📚 عدد المواد</div><div style={{ ...cardValueStyle, color: "#16a34a" }}>{subjects.length}</div></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: isMobile ? "5px" : "10px", margin: isMobile ? "12px 0" : "20px 0" }}>
        <button onClick={() => setActiveTab("half")} style={tabStyle(activeTab === "half", "#2563eb", isMobile)}>📘 نصف السنة</button>
        <button onClick={() => setActiveTab("final")} style={tabStyle(activeTab === "final", "#16a34a", isMobile)}>📗 نهاية السنة</button>
        <button onClick={() => setActiveTab("report")} style={tabStyle(activeTab === "report", "#9333ea", isMobile)}>📄 تقرير الطالبات</button>
      </div>

      {activeTab !== "report" && (
        <>
          <select value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)}
            style={{ width: isMobile ? "100%" : "300px", maxWidth: "100%", padding: isMobile ? "9px" : "10px", marginBottom: isMobile ? "10px" : "20px", border: "1px solid #cbd5e1", borderRadius: "8px", background: "#fff", fontSize: isMobile ? "12px" : "14px" }}>
            <option value="">اختر الطالبة</option>
            {students.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <h3 style={{ fontSize: isMobile ? "13px" : "18px", margin: isMobile ? "6px 0 10px" : undefined }}>المرحلة: <span style={{ color: "#2563eb" }}>{selectedGrade || "-"}</span></h3>
          <hr />
        </>
      )}

      {activeTab === "half" && (selectedStudent
        ? <HalfYearTable studentId={selectedStudent} subjects={subjects} rows={halfYearRows} onRowsChange={saveHalfYearRows} />
        : <EmptyMessage text="اختر طالبة لعرض درجات نصف السنة" />)}

      {activeTab === "final" && (selectedStudent
        ? <FinalTable subjects={subjects} halfYearRows={halfYearRows} finalData={studentFinalData} onFinalExamChange={saveFinalData} />
        : <EmptyMessage text="اختر طالبة لعرض درجات نهاية السنة" />)}

      {activeTab === "report" && <StudentReport students={students} halfYearData={halfYearData} finalData={finalData} />}
    </div>
  );
}

const cardStyleResponsive = (isMobile) => ({ background: "#ffffff", borderRadius: isMobile ? "10px" : "16px", padding: isMobile ? "9px 5px" : "18px", boxShadow: "0 6px 18px rgba(0,0,0,.08)", minWidth: 0, textAlign: "center" });
const cardLabelStyle = { color: "#64748b", fontSize: "14px" };
const cardValueStyle = { marginTop: "10px", fontSize: "20px", fontWeight: "bold", color: "#1e293b" };
const tabStyle = (active, activeColor, isMobile) => ({ padding: isMobile ? "9px 3px" : "10px 20px", fontSize: isMobile ? "10px" : "14px", background: active ? activeColor : "#ddd", color: active ? "#fff" : "#000", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" });

function EmptyMessage({ text }) {
  return <div style={{ marginTop: "20px", padding: "30px", background: "#fff", borderRadius: "12px", textAlign: "center", color: "#64748b", boxShadow: "0 6px 18px rgba(0,0,0,.06)" }}>{text}</div>;
}
