import { useEffect, useState } from "react";

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const present = attendance.filter(
  (a) => a.status === "حاضر"
).length;

const absent = attendance.filter(
  (a) => a.status === "غائب"
).length;

const late = attendance.filter(
  (a) => a.status === "متأخر"
).length;

  const [form, setForm] = useState({
    studentId: "",
    studentName: "",
    date: "",
    status: "حاضر",
  });

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("students")) || [];
    const a = JSON.parse(localStorage.getItem("attendance")) || [];

    setStudents(s);
    setAttendance(a);
  }, []);

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  return (
    <div style={{ padding: "20px" }}>
  <h2>📅 إدارة الحضور</h2>
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "15px",
    margin: "20px 0",
  }}
>
  <div
    style={{
      background: "#dcfce7",
      padding: "15px",
      borderRadius: "10px",
      textAlign: "center",
      border: "2px solid #16a34a",
    }}
  >
    <h3>✅ الحاضرات</h3>
    <h1>{present}</h1>
  </div>

  <div
    style={{
      background: "#fee2e2",
      padding: "15px",
      borderRadius: "10px",
      textAlign: "center",
      border: "2px solid #dc2626",
    }}
  >
    <h3>❌ الغائبات</h3>
    <h1>{absent}</h1>
  </div>

  <div
    style={{
      background: "#fef3c7",
      padding: "15px",
      borderRadius: "10px",
      textAlign: "center",
      border: "2px solid #f59e0b",
    }}
  >
    <h3>⏰ المتأخرات</h3>
    <h1>{late}</h1>
  </div>
</div>
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(2,1fr)",
      gap: "15px",
      marginTop: "20px",
    }}
  >
    <select
      value={form.studentId}
      onChange={(e) => {
        const student = students.find(
          (s) => s.id === Number(e.target.value)
        );

        setForm({
          ...form,
          studentId: student.id,
          studentName: student.name,
        });
      }}
    >
      <option value="">اختر الطالبة</option>

      {students.map((s) => (
        <option key={s.id} value={s.id}>
          {s.name}
        </option>
      ))}
    </select>

    <input
      type="date"
      value={form.date}
      onChange={(e) =>
        setForm({ ...form, date: e.target.value })
      }
    />

    <select
      value={form.status}
      onChange={(e) =>
        setForm({ ...form, status: e.target.value })
      }
    >
      <option>حاضر</option>
      <option>غائب</option>
      <option>متأخر</option>
    </select>
  </div>
  <button
  onClick={() => {
    if (!form.studentId || !form.date) {
      alert("اختر الطالبة والتاريخ");
      return;
    }

    const record = {
      id: Date.now(),
      studentId: form.studentId,
      studentName: form.studentName,
      date: form.date,
      status: form.status,
    };

    setAttendance([...attendance, record]);

    setForm({
      studentId: "",
      studentName: "",
      date: "",
      status: "حاضر",
    });
  }}
  style={{
    marginTop: "20px",
    padding: "12px",
    width: "100%",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  }}
>
  💾 حفظ الحضور
</button>
<table
  border="1"
  cellPadding="8"
  style={{
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse",
  }}
>
  <thead>
    <tr>
      <th>الطالبة</th>
      <th>التاريخ</th>
      <th>الحالة</th>
<th>إجراء</th>
    </tr>
  </thead>

  <tbody>
    {attendance.map((a) => (
      <tr key={a.id}>
        <td>{a.studentName}</td>
        <td>{a.date}</td>
       <td>{a.status}</td>

<td>
  <button
    onClick={() =>
      setAttendance(attendance.filter((item) => item.id !== a.id))
    }
    style={{
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "6px 12px",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    حذف
  </button>
</td>
      </tr>
    ))}
  </tbody>
</table>
</div>
  );
}