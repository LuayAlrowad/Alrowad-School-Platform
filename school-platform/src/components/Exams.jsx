import { useEffect, useState } from "react";

const grades = [
  "الأول المتوسط", "الثاني المتوسط", "الثالث المتوسط",
  "الرابع العلمي", "الرابع الأدبي", "الخامس العلمي",
  "الخامس الأدبي", "السادس العلمي", "السادس الأدبي",
];

const emptyExam = {
  title: "",
  grade: "",
  subject: "",
  teacher: "",
  type: "يومي",
  date: "",
  time: "",
  instructions: "",
  questions: "",
  questionFile: null,
};

export default function Exams() {
  const [exams, setExams] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("exams")) || [];
    } catch {
      return [];
    }
  });
  const [form, setForm] = useState(emptyExam);

  useEffect(() => {
    localStorage.setItem("exams", JSON.stringify(exams));
  }, [exams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("الملف يجب أن يكون PDF أو Word أو صورة");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("حجم الملف كبير. الحد الحالي 2 MB");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({
        ...current,
        questionFile: {
          name: file.name,
          type: file.type,
          data: reader.result,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const saveExam = () => {
    if (!form.title.trim() || !form.grade || !form.subject.trim() || !form.teacher.trim()) {
      alert("أكمل عنوان الامتحان والصف والمادة واسم المُدرّسة");
      return;
    }

    setExams((current) => [
      { ...form, id: Date.now() },
      ...current,
    ]);
    setForm(emptyExam);
  };

  const removeExam = (id) => {
    if (!window.confirm("حذف الامتحان؟")) return;
    setExams((current) => current.filter((exam) => exam.id !== id));
  };

  return (
    <div style={{ padding: "28px", direction: "rtl" }}>
      <h1 style={{ marginTop: 0, color: "#1e3a8a" }}>🧪 إدارة الامتحانات</h1>

      <div style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 4px 14px rgba(0,0,0,.08)",
        marginBottom: "24px",
      }}>
        <h2 style={{ marginTop: 0 }}>إضافة امتحان جديد</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "12px",
        }}>
          <input name="title" value={form.title} onChange={handleChange} placeholder="عنوان الامتحان" style={inputStyle} />

          <select name="grade" value={form.grade} onChange={handleChange} style={inputStyle}>
            <option value="">اختيار الصف</option>
            {grades.map((grade) => <option key={grade}>{grade}</option>)}
          </select>

          <input name="subject" value={form.subject} onChange={handleChange} placeholder="المادة" style={inputStyle} />
          <input name="teacher" value={form.teacher} onChange={handleChange} placeholder="اسم المُدرّسة" style={inputStyle} />

          <select name="type" value={form.type} onChange={handleChange} style={inputStyle}>
            <option>يومي</option>
            <option>شهري</option>
            <option>نصف السنة</option>
            <option>نهائي</option>
          </select>

          <input type="date" name="date" value={form.date} onChange={handleChange} style={inputStyle} />
          <input type="time" name="time" value={form.time} onChange={handleChange} style={inputStyle} />
        </div>

        <textarea
          name="instructions"
          value={form.instructions}
          onChange={handleChange}
          placeholder="تعليمات الامتحان"
          rows="3"
          style={textareaStyle}
        />

        <textarea
          name="questions"
          value={form.questions}
          onChange={handleChange}
          placeholder="أسئلة الامتحان"
          rows="6"
          style={textareaStyle}
        />

        <div style={fileBoxStyle}>
          <label style={{ fontWeight: "bold", color: "#1e3a8a" }}>
            📎 رفع ملف الأسئلة
          </label>
          <input
            type="file"
            accept=".pdf,.doc,.docx,image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            style={{ marginTop: "10px" }}
          />
          {form.questionFile && (
            <div style={{ marginTop: "8px", color: "#166534" }}>
              ✅ تم اختيار: {form.questionFile.name}
            </div>
          )}
        </div>

        <button type="button" onClick={saveExam} style={saveButton}>
          💾 حفظ الامتحان
        </button>
      </div>

      <div style={{ display: "grid", gap: "14px" }}>
        {exams.length === 0 ? (
          <div style={emptyStyle}>لا توجد امتحانات مضافة حالياً.</div>
        ) : (
          exams.map((exam) => (
            <div key={exam.id} style={cardStyle}>
              <h3 style={{ margin: "0 0 10px", color: "#1e3a8a" }}>{exam.title}</h3>
              <div style={{ lineHeight: 1.9 }}>
                <strong>الصف:</strong> {exam.grade} | <strong>المادة:</strong> {exam.subject}
                {" "} | <strong>المُدرّسة:</strong> {exam.teacher}
                <br />
                <strong>نوع الامتحان:</strong> {exam.type}
                {exam.date && <> | <strong>التاريخ:</strong> {exam.date}</>}
                {exam.time && <> | <strong>الوقت:</strong> {exam.time}</>}
                {exam.instructions && <><br /><strong>التعليمات:</strong> {exam.instructions}</>}
                {exam.questions && <><br /><strong>الأسئلة:</strong><div style={{ whiteSpace: "pre-wrap" }}>{exam.questions}</div></>}
                {exam.questionFile && (
                  <>
                    <br />
                    <strong>ملف الأسئلة:</strong>{" "}
                    <a
                      href={exam.questionFile.data}
                      target="_blank"
                      rel="noreferrer"
                      download={exam.questionFile.name}
                      style={{ color: "#1e40af", fontWeight: "bold" }}
                    >
                      📄 فتح / تحميل {exam.questionFile.name}
                    </a>
                  </>
                )}
              </div>

              <button type="button" onClick={() => removeExam(exam.id)} style={deleteButton}>
                حذف
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "10px",
  fontSize: "15px",
  background: "#fff",
};

const textareaStyle = {
  ...inputStyle,
  width: "100%",
  boxSizing: "border-box",
  marginTop: "12px",
  resize: "vertical",
};

const fileBoxStyle = {
  marginTop: "12px",
  padding: "14px",
  border: "1px dashed #1e40af",
  borderRadius: "10px",
  background: "#eff6ff",
};

const saveButton = {
  marginTop: "12px",
  padding: "12px 24px",
  background: "#1e40af",
  color: "#fff",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

const deleteButton = {
  marginTop: "12px",
  padding: "8px 14px",
  background: "#dc2626",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const emptyStyle = {
  background: "#fff",
  padding: "28px",
  borderRadius: "16px",
  textAlign: "center",
  color: "#64748b",
};

const cardStyle = {
  background: "#fff",
  padding: "18px",
  borderRadius: "16px",
  boxShadow: "0 3px 10px rgba(0,0,0,.06)",
  borderRight: "5px solid #1e40af",
};
