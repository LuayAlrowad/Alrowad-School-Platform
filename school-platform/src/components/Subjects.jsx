import { useEffect, useState } from "react";

export default function Subjects() {
  const grades = [
    "الأول المتوسط",
    "الثاني المتوسط",
    "الثالث المتوسط",
    "الرابع العلمي",
    "الخامس العلمي",
    "السادس العلمي",
    "الرابع الأدبي",
    "الخامس الأدبي",
    "السادس الأدبي",
  ];

  const defaultSubjects = {
    "الأول المتوسط": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "الرياضيات",
      "العلوم",
      "الاجتماعيات",
      "الحاسوب",
    ],

    "الثاني المتوسط": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "الرياضيات",
      "العلوم",
      "الاجتماعيات",
      "الحاسوب",
    ],

    "الثالث المتوسط": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "الرياضيات",
      "الكيمياء",
      "الفيزياء",
      "الأحياء",
      "الاجتماعيات",
    ],

    "الرابع العلمي": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "الرياضيات",
      "الكيمياء",
      "الفيزياء",
      "الأحياء",
      "الحاسوب",
    ],

    "الخامس العلمي": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "الرياضيات",
      "الكيمياء",
      "الفيزياء",
      "الأحياء",
    ],

    "السادس العلمي": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "الرياضيات",
      "الكيمياء",
      "الفيزياء",
      "الأحياء",
    ],

    "الرابع الأدبي": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "التاريخ",
      "الجغرافية",
      "الاقتصاد",
      "الفلسفة",
    ],

    "الخامس الأدبي": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "التاريخ",
      "الجغرافية",
      "الاقتصاد",
      "الفلسفة",
    ],

    "السادس الأدبي": [
      "الإسلامية",
      "العربية",
      "الإنكليزية",
      "التاريخ",
      "الجغرافية",
      "الاقتصاد",
      "الفلسفة",
    ],
  };
    const [selectedGrade, setSelectedGrade] = useState(grades[0]);
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("subjects")) ||
      defaultSubjects;

    localStorage.setItem("subjects", JSON.stringify(saved));

    setSubjects(saved[selectedGrade] || []);
  }, []);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("subjects")) ||
      defaultSubjects;

    setSubjects(saved[selectedGrade] || []);
  }, [selectedGrade]);

  const saveSubjects = (list) => {
    const saved =
      JSON.parse(localStorage.getItem("subjects")) ||
      defaultSubjects;

    saved[selectedGrade] = list;

    localStorage.setItem(
      "subjects",
      JSON.stringify(saved)
    );

    setSubjects(list);
  };

  const addSubject = () => {
    if (!newSubject.trim()) return;

    saveSubjects([...subjects, newSubject]);

    setNewSubject("");
  };

  const removeSubject = (index) => {
    saveSubjects(subjects.filter((_, i) => i !== index));
  };
    return (
    <div style={{ padding: 20 }}>
      <h2>📚 إدارة المواد الدراسية</h2>

      <div style={{ marginBottom: 20 }}>
        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
          style={{
            padding: 10,
            width: "100%",
            marginBottom: 10,
          }}
        >
          {grades.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>

        <div
          style={{
            display: "flex",
            gap: 10,
          }}
        >
          <input
            type="text"
            placeholder="اسم المادة"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            style={{
              flex: 1,
              padding: 10,
            }}
          />

          <button
            onClick={addSubject}
            style={{
              padding: "10px 20px",
              background: "#16a34a",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            ➕ إضافة
          </button>
        </div>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
        }}
      >
        <thead>
          <tr style={{ background: "#2563eb", color: "#fff" }}>
            <th style={{ padding: 10 }}>#</th>
            <th>المادة</th>
            <th>إجراء</th>
          </tr>
        </thead>

        <tbody>
          {subjects.map((subject, index) => (
            <tr key={index}>
              <td style={{ padding: 10 }}>{index + 1}</td>
              <td>{subject}</td>
              <td>
                <button
                  onClick={() => removeSubject(index)}
                  style={{
                    background: "#dc2626",
                    color: "#fff",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  🗑 حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
