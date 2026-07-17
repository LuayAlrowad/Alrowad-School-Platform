import { calcFinal } from "./grades/gradeCalculations";

export default function StudentReport({ students = [], halfYearData = {}, finalData = {} }) {
  const getStudentResult = (studentId) => {
    const key = String(studentId);
    const rows = halfYearData[key] || [];
    const exams = finalData[key] || {};

    const completedGrades = rows.map((row) => {
      const finalExam = exams[row.subject]?.finalExam ?? "";
      if (row.yearly === undefined || row.yearly === "" || finalExam === "") return null;
      return Number(calcFinal(row.yearly, finalExam));
    }).filter((grade) => grade !== null && !Number.isNaN(grade));

    if (completedGrades.length === 0) return { average: "-", result: "—", status: "غير مكتملة" };

    const average = completedGrades.reduce((sum, grade) => sum + grade, 0) / completedGrades.length;
    const hasFailure = completedGrades.some((grade) => grade < 50);

    return {
      average: average.toFixed(2),
      result: hasFailure ? "راسبة" : "ناجحة",
      status: completedGrades.length === rows.length && rows.length > 0 ? "مكتملة" : "غير مكتملة",
    };
  };

  const th = { padding: "13px", background: "#E91E63", color: "#fff", border: "1px solid #ddd", whiteSpace: "nowrap" };
  const td = { padding: "12px", border: "1px solid #ddd", textAlign: "center", whiteSpace: "nowrap" };

  return (
    <div style={{ marginTop: 20, background: "#fff", padding: 20, borderRadius: 15, boxShadow: "0 6px 18px rgba(0,0,0,.08)" }}>
      <h2 style={{ color: "#E91E63", marginBottom: 20, textAlign: "center" }}>📄 تقرير الطالبات</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "950px" }}>
          <thead><tr>
            <th style={th}>الاسم</th><th style={th}>المرحلة</th><th style={th}>الشعبة</th><th style={th}>ولي الأمر</th>
            <th style={th}>الهاتف</th><th style={th}>المعدل النهائي</th><th style={th}>النتيجة</th><th style={th}>الحالة</th>
          </tr></thead>
          <tbody>
            {students.length === 0 ? <tr><td style={td} colSpan="8">لا توجد طالبات</td></tr> :
              students.map((student) => {
                const result = getStudentResult(student.id);
                return <tr key={student.id}>
                  <td style={td}>{student.name || "-"}</td><td style={td}>{student.grade || "-"}</td>
                  <td style={td}>{student.section || "-"}</td><td style={td}>{student.parent || "-"}</td>
                  <td style={td}>{student.phone || "-"}</td>
                  <td style={{ ...td, fontWeight: "bold", color: "#2563EB" }}>{result.average}</td>
                  <td style={{ ...td, fontWeight: "bold", color: result.result === "ناجحة" ? "#15803D" : result.result === "راسبة" ? "#DC2626" : "#64748B" }}>{result.result}</td>
                  <td style={{ ...td, fontWeight: "bold", color: result.status === "مكتملة" ? "#15803D" : "#D97706" }}>{result.status}</td>
                </tr>;
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
