import { useState } from "react";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [stage, setStage] = useState("");
   const [grade, setGrade] = useState("");
   console.log("Stage =", stage);
const [section, setSection] = useState("");
  const grades = {
    "الابتدائية": [
      "الأول",
      "الثاني",
      "الثالث",
      "الرابع",
      "الخامس",
      "السادس",
    ],
    "المتوسطة": [
      "الأول المتوسط",
      "الثاني المتوسط",
      "الثالث المتوسط",
    ],
    "الإعدادية": [
      "الرابع العلمي",
      "الرابع الأدبي",
      "الخامس العلمي",
      "الخامس الأدبي",
      "السادس العلمي",
      "السادس الأدبي",
    ],
  };

  function addStudent() {
    if (!name || !stage || !grade) {
      alert("يرجى ملء جميع الحقول");
      return;
    }

    setStudents([
  ...students,
  {
    id: Date.now(),
    name,
    stage,
    grade,
    section,
  },
]);

    setName("");
    setStage("");
    setGrade("");
  }

  return (
    <div style={{ padding: "25px" }}>
      <h1>👩‍🎓 إدارة الطالبات</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="اسم الطالبة"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "10px", width: "220px" }}
        />

        <select
          value={stage}
          onChange={(e) => {
            setStage(e.target.value);
            setGrade("");
          }}
          style={{ padding: "10px", width: "170px" }}
        >
          <option value="">اختر المرحلة</option>
          <option value="الابتدائية">الابتدائية</option>
          <option value="المتوسطة">المتوسطة</option>
          <option value="الإعدادية">الإعدادية</option>
        </select>

        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          style={{ padding: "10px", width: "200px" }}
        >
          <option value="">اختر الصف</option>

          {stage &&
            grades[stage].map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
        </select>
<select
  value={section}
  onChange={(e) => setSection(e.target.value)}
  style={{ padding: "10px", width: "150px" }}
>
  <option value="">اختر الشعبة</option>
  <option value="أ">أ</option>
  <option value="ب">ب</option>
  <option value="ج">ج</option>
  <option value="د">د</option>
</select>
        <button
          onClick={addStudent}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          ➕ إضافة
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>الاسم</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>المرحلة</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>الصف</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {student.name}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {student.stage}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                {student.grade}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}