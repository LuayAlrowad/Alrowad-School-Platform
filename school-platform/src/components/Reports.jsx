import { useEffect, useState } from "react";
import FeesReport from "./FeesReport";

export default function Reports() {
  const [students, setStudents] = useState([]);
  const [payments, setPayments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [activeReport, setActiveReport] = useState("students");

  useEffect(() => {
    const loadData = () => {
      setStudents(
        JSON.parse(localStorage.getItem("students")) || []
      );

      setPayments(
        JSON.parse(localStorage.getItem("fees")) || []
      );

      setAttendance(
        JSON.parse(localStorage.getItem("attendance")) || []
      );
    };

    loadData();
    window.addEventListener("focus", loadData);

    return () => {
      window.removeEventListener("focus", loadData);
    };
  }, []);

  return (
    <div
      style={{
        padding: "25px",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <h2>📄 التقارير</h2>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <ReportButton
          active={activeReport === "students"}
          onClick={() => setActiveReport("students")}
          color="#2563eb"
        >
          👩‍🎓 تقرير الطالبات
        </ReportButton>

        <ReportButton
          active={activeReport === "fees"}
          onClick={() => setActiveReport("fees")}
          color="#16a34a"
        >
          💰 تقرير الأقساط
        </ReportButton>

        <ReportButton
          active={activeReport === "attendance"}
          onClick={() => setActiveReport("attendance")}
          color="#ea580c"
        >
          📅 تقرير الحضور
        </ReportButton>
      </div>

      {activeReport === "students" && (
        <StudentsReport students={students} />
      )}

      {activeReport === "fees" && (
        <FeesReport
          students={students}
          payments={payments}
        />
      )}

      {activeReport === "attendance" && (
        <AttendanceReport
          students={students}
          attendance={attendance}
        />
      )}
    </div>
  );
}

function StudentsReport({ students }) {
  return (
    <ReportBox title="👩‍🎓 تقرير الطالبات">
      <Table>
        <thead>
          <tr>
            <th style={cellStyle}>الطالبة</th>
            <th style={cellStyle}>المرحلة</th>
            <th style={cellStyle}>الشعبة</th>
            <th style={cellStyle}>ولي الأمر</th>
            <th style={cellStyle}>الهاتف</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td style={cellStyle} colSpan="5">
                لا توجد طالبات
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td style={cellStyle}>{student.name}</td>
                <td style={cellStyle}>{student.grade || "-"}</td>
                <td style={cellStyle}>{student.section || "-"}</td>
                <td style={cellStyle}>{student.parent || "-"}</td>
                <td style={cellStyle}>{student.phone || "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </ReportBox>
  );
}

function AttendanceReport({ students, attendance }) {
  return (
    <ReportBox title="📅 تقرير الحضور">
      <Table>
        <thead>
          <tr>
            <th style={cellStyle}>الطالبة</th>
            <th style={cellStyle}>حاضر</th>
            <th style={cellStyle}>غائب</th>
            <th style={cellStyle}>متأخر</th>
            <th style={cellStyle}>إجمالي السجلات</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td style={cellStyle} colSpan="5">
                لا توجد طالبات
              </td>
            </tr>
          ) : (
            students.map((student) => {
              const records = attendance.filter(
                (record) =>
                  String(record.studentId) === String(student.id)
              );

              const present = records.filter(
                (record) => record.status === "حاضر"
              ).length;

              const absent = records.filter(
                (record) => record.status === "غائب"
              ).length;

              const late = records.filter(
                (record) => record.status === "متأخر"
              ).length;

              return (
                <tr key={student.id}>
                  <td style={cellStyle}>{student.name}</td>
                  <td style={{ ...cellStyle, color: "#16a34a" }}>
                    {present}
                  </td>
                  <td style={{ ...cellStyle, color: "#dc2626" }}>
                    {absent}
                  </td>
                  <td style={{ ...cellStyle, color: "#d97706" }}>
                    {late}
                  </td>
                  <td style={cellStyle}>{records.length}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </Table>
    </ReportBox>
  );
}

function ReportButton({
  active,
  onClick,
  color,
  children,
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "12px 20px",
        background: active ? color : "#e2e8f0",
        color: active ? "#fff" : "#1e293b",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      {children}
    </button>
  );
}

function ReportBox({ title, children }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,.08)",
      }}
    >
      <h3>{title}</h3>
      <div style={{ overflowX: "auto" }}>{children}</div>
    </div>
  );
}

function Table({ children }) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "center",
      }}
    >
      {children}
    </table>
  );
}

const cellStyle = {
  padding: "10px",
  borderBottom: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};
