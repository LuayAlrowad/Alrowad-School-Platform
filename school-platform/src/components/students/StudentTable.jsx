import { useEffect, useState } from "react";

export default function StudentTable({
  students,
  onEdit,
  onDelete,
  onProfile,
}) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile) {
    return (
      <div style={{ display: "grid", gap: "10px" }}>
        {students.length === 0 ? (
          <div style={{ ...mobileCard, textAlign: "center" }}>لا توجد طالبات</div>
        ) : (
          students.map((student) => (
            <div key={student.id} style={mobileCard}>
              <div style={{ fontSize: "17px", fontWeight: "bold", color: "#c2185b", marginBottom: "8px" }}>
                👩‍🎓 {student.name}
              </div>

              <div style={mobileInfo}>
                <span><b>الرقم الامتحاني:</b> {student.examNo || "-"}</span>
                <span><b>المرحلة:</b> {student.grade || "-"}</span>
                <span><b>الشعبة:</b> {student.section || "-"}</span>
                <span><b>ولي الأمر:</b> {student.parent || "-"}</span>
                <span><b>الهاتف:</b> {student.phone || "-"}</span>
              </div>

              <div style={{ marginTop: "8px", fontWeight: "bold", color: student.status === "مدفوع" ? "green" : "red" }}>
                الحالة: {student.status}
              </div>

              <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <button style={actionButton} onClick={() => onEdit(student)}>✏️ تعديل</button>
                <button style={actionButton} onClick={() => onProfile(student)}>👤 الملف</button>
                <button style={{ ...actionButton, color: "red" }} onClick={() => onDelete(student.id)}>🗑️ حذف</button>
              </div>
            </div>
          ))
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "900px" }}>
          <thead style={{ background: "#c2185b", color: "#fff" }}>
            <tr>
              <th style={th}>الاسم</th>
              <th style={th}>الرقم الامتحاني</th>
              <th style={th}>المرحلة</th>
              <th style={th}>الشعبة</th>
              <th style={th}>ولي الأمر</th>
              <th style={th}>الهاتف</th>
              <th style={th}>الحالة</th>
              <th style={th}>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr><td colSpan="8" style={td}>لا توجد طالبات</td></tr>
            ) : students.map((student) => (
              <tr key={student.id}>
                <td style={td}>{student.name}</td>
                <td style={td}>{student.examNo}</td>
                <td style={td}>{student.grade}</td>
                <td style={td}>{student.section}</td>
                <td style={td}>{student.parent}</td>
                <td style={td}>{student.phone}</td>
                <td style={td}>
                  <span style={{ color: student.status === "مدفوع" ? "green" : "red", fontWeight: "bold" }}>
                    {student.status}
                  </span>
                </td>
                <td style={td}>
                  <div style={{ display: "flex", gap: "6px", justifyContent: "center", flexWrap: "wrap" }}>
                    <button onClick={() => onEdit(student)}>✏️</button>
                    <button title="ملف الطالبة" onClick={() => onProfile(student)}>👤</button>
                    <button onClick={() => onDelete(student.id)} style={{ color: "red" }}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const th = { padding: "14px", textAlign: "center" };
const td = { padding: "12px", textAlign: "center", borderBottom: "1px solid #eee" };
const mobileCard = {
  background: "#fff",
  borderRadius: "14px",
  padding: "14px",
  boxShadow: "0 4px 12px rgba(0,0,0,.08)",
  borderTop: "3px solid #e91e63",
};
const mobileInfo = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "7px",
  fontSize: "13px",
};
const actionButton = {
  flex: 1,
  border: "1px solid #eee",
  background: "#fafafa",
  padding: "9px 5px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};
