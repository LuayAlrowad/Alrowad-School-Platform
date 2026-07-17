import { useEffect, useState } from "react";
import { calcAverage, calcYearly } from "./grades/gradeCalculations";

const emptyRow = (subject) => ({
  subject, month1: "", month2: "", firstTerm: "", midYear: "",
  month3: "", month4: "", secondTerm: "", yearly: "",
});

export default function HalfYearTable({ studentId, subjects = [], rows = [], onRowsChange }) {
  const [draftRows, setDraftRows] = useState([]);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const nextRows = subjects.map((subject) => {
      const saved = rows.find((row) => row.subject === subject);
      return saved ? { ...saved } : emptyRow(subject);
    });
    setDraftRows(nextRows);
  }, [studentId, subjects, rows]);

  const cleanGrade = (value) =>
    value === "" ? "" : Math.max(0, Math.min(100, Number(value)));

  const update = (index, key, value) => {
    const updatedRows = draftRows.map((row, rowIndex) => {
      if (rowIndex !== index) return row;
      const updatedRow = { ...row, [key]: cleanGrade(value) };
      updatedRow.firstTerm = calcAverage(updatedRow.month1, updatedRow.month2);
      updatedRow.secondTerm = calcAverage(updatedRow.month3, updatedRow.month4);
      updatedRow.yearly = calcYearly(updatedRow.firstTerm, updatedRow.midYear, updatedRow.secondTerm);
      return updatedRow;
    });
    setDraftRows(updatedRows);
    onRowsChange(updatedRows);
  };

  const th = { padding: "12px", background: "#E91E63", color: "#fff", border: "1px solid #ddd", fontSize: "15px", whiteSpace: "nowrap" };
  const td = { padding: "10px", border: "1px solid #ddd", textAlign: "center", fontSize: "14px", whiteSpace: "nowrap" };
  const inputStyle = { width: isMobile ? "100%" : "70px", boxSizing: "border-box", padding: isMobile ? "5px 2px" : "6px", textAlign: "center", border: "1px solid #CBD5E1", borderRadius: "6px", fontSize: isMobile ? "12px" : "14px" };

  const gradeInput = (row, index, key) => (
    <input type="number" min="0" max="100" value={row[key]}
      onChange={(e) => update(index, key, e.target.value)} style={inputStyle} />
  );

  return (
    <div style={{ marginTop: isMobile ? 10 : 20, background: "#fff", padding: isMobile ? 8 : 20, borderRadius: 15, boxShadow: "0 6px 18px rgba(0,0,0,.08)" }}>
      <h2 style={{ color: "#E91E63", margin: isMobile ? "6px 0 12px" : "0 0 20px", textAlign: "center", fontSize: isMobile ? "17px" : "24px" }}>📘 درجات نصف السنة</h2>
      {isMobile ? (
        <div style={{ display: "grid", gap: "10px" }}>
          {draftRows.map((row, index) => (
            <div key={row.subject} style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "10px", background: "#fff" }}>
              <div style={{ color: "#E91E63", fontWeight: "bold", fontSize: "15px", textAlign: "center", marginBottom: "9px" }}>📚 {row.subject}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
                <MobileField label="الشهر الأول">{gradeInput(row, index, "month1")}</MobileField>
                <MobileField label="الشهر الثاني">{gradeInput(row, index, "month2")}</MobileField>
                <MobileValue label="معدل الأول" value={row.firstTerm} color="#2563EB" />
                <MobileField label="نصف السنة">{gradeInput(row, index, "midYear")}</MobileField>
                <MobileField label="الشهر الثالث">{gradeInput(row, index, "month3")}</MobileField>
                <MobileField label="الشهر الرابع">{gradeInput(row, index, "month4")}</MobileField>
                <MobileValue label="معدل الثاني" value={row.secondTerm} color="#2563EB" />
                <MobileValue label="السعي السنوي" value={row.yearly} color="#C2410C" wide />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "1050px" }}>
            <thead><tr>
              <th style={th}>المادة</th><th style={th}>الشهر الأول</th><th style={th}>الشهر الثاني</th>
              <th style={th}>معدل الفصل الأول</th><th style={th}>امتحان نصف السنة</th>
              <th style={th}>الشهر الثالث</th><th style={th}>الشهر الرابع</th>
              <th style={th}>معدل الفصل الثاني</th><th style={th}>السعي السنوي</th>
            </tr></thead>
            <tbody>
              {draftRows.map((row, index) => (
                <tr key={row.subject}>
                  <td style={td}>{row.subject}</td>
                  <td style={td}>{gradeInput(row, index, "month1")}</td>
                  <td style={td}>{gradeInput(row, index, "month2")}</td>
                  <td style={{ ...td, background: "#F8FAFC", fontWeight: "bold", color: "#2563EB" }}>{row.firstTerm === "" ? "-" : row.firstTerm}</td>
                  <td style={td}>{gradeInput(row, index, "midYear")}</td>
                  <td style={td}>{gradeInput(row, index, "month3")}</td>
                  <td style={td}>{gradeInput(row, index, "month4")}</td>
                  <td style={{ ...td, background: "#F8FAFC", fontWeight: "bold", color: "#2563EB" }}>{row.secondTerm === "" ? "-" : row.secondTerm}</td>
                  <td style={{ ...td, background: "#FFF7ED", fontWeight: "bold", color: "#C2410C" }}>{row.yearly === "" ? "-" : row.yearly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function MobileField({ label, children }) {
  return (
    <div style={{ background: "#f8fafc", borderRadius: "8px", padding: "6px 3px", textAlign: "center", minWidth: 0 }}>
      <div style={{ fontSize: "9px", color: "#64748b", marginBottom: "4px", whiteSpace: "nowrap" }}>{label}</div>
      {children}
    </div>
  );
}

function MobileValue({ label, value, color, wide = false }) {
  return (
    <div style={{ background: color === "#C2410C" ? "#FFF7ED" : "#EFF6FF", borderRadius: "8px", padding: "6px 3px", textAlign: "center", gridColumn: wide ? "span 2" : "auto", minWidth: 0 }}>
      <div style={{ fontSize: "9px", color: "#64748b", marginBottom: "6px", whiteSpace: "nowrap" }}>{label}</div>
      <div style={{ fontSize: "15px", fontWeight: "bold", color }}>{value === "" ? "-" : value}</div>
    </div>
  );
}
