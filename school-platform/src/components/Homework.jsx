import { useEffect, useState } from "react";

const emptyHomework = {
  title: "",
  grade: "",
  subject: "",
  teacher: "",
  dueDate: "",
  details: "",
};

export default function Homework() {
  const [homeworks, setHomeworks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("homeworks")) || [];
    } catch {
      return [];
    }
  });
  const [form, setForm] = useState(emptyHomework);

  useEffect(() => {
    localStorage.setItem("homeworks", JSON.stringify(homeworks));
  }, [homeworks]);

  const handleChange = (e) => {
    const name = e.currentTarget.name;
    const value = e.currentTarget.value;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addHomework = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.grade || !form.subject.trim()) return;

    setHomeworks((prev) => [
      { ...form, id: Date.now() },
      ...prev,
    ]);
    setForm(emptyHomework);
  };

  const deleteHomework = (id) => {
    setHomeworks((prev) => prev.filter((item) => item.id !== id));
  };

  const inputStyle = {
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "15px",
    background: "#fff",
  };

  return (
    <div style={{ padding: "28px", direction: "rtl" }}>
      <h1 style={{ marginTop: 0, color: "#1e3a8a" }}>📝 الواجبات</h1>

      <form
        onSubmit={addHomework}
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ marginTop: 0 }}>إضافة واجب جديد</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: "12px",
          }}
        >
          <input
            name="title"
            value={form.title}
            onInput={handleChange}
            dir="rtl"
            lang="ar"
            inputMode="text"
            placeholder="عنوان الواجب"
            style={inputStyle}
          />

          <select
            name="grade"
            value={form.grade}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">اختيار الصف</option>
            <option>الأول المتوسط</option>
            <option>الثاني المتوسط</option>
            <option>الثالث المتوسط</option>
            <option>الرابع العلمي</option>
            <option>الرابع الأدبي</option>
            <option>الخامس العلمي</option>
            <option>الخامس الأدبي</option>
            <option>السادس العلمي</option>
            <option>السادس الأدبي</option>
          </select>

          <input
            name="subject"
            value={form.subject}
            onInput={handleChange}
            dir="rtl"
            lang="ar"
            inputMode="text"
            placeholder="المادة"
            style={inputStyle}
          />

          <input
            name="teacher"
            value={form.teacher}
            onInput={handleChange}
            dir="rtl"
            lang="ar"
            inputMode="text"
            placeholder="اسم المُدرّسة"
            style={inputStyle}
          />

          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <textarea
          name="details"
          value={form.details}
          onInput={handleChange}
          dir="rtl"
          lang="ar"
          placeholder="تفاصيل الواجب"
          rows="4"
          style={{
            ...inputStyle,
            width: "100%",
            boxSizing: "border-box",
            marginTop: "12px",
            resize: "vertical",
          }}
        />

        <button
          type="submit"
          style={{
            marginTop: "12px",
            padding: "12px 24px",
            background: "#1e40af",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          حفظ الواجب
        </button>
      </form>

      <div style={{ display: "grid", gap: "14px" }}>
        {homeworks.length === 0 ? (
          <div
            style={{
              background: "#fff",
              padding: "28px",
              borderRadius: "16px",
              textAlign: "center",
              color: "#64748b",
            }}
          >
            لا توجد واجبات مضافة حالياً.
          </div>
        ) : (
          homeworks.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff",
                padding: "18px",
                borderRadius: "16px",
                boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
                borderRight: "5px solid #1e40af",
              }}
            >
              <h3 style={{ margin: "0 0 10px", color: "#1e3a8a" }}>
                {item.title}
              </h3>
              <div style={{ lineHeight: 1.9 }}>
                <strong>الصف:</strong> {item.grade} |{" "}
                <strong>المادة:</strong> {item.subject}
                {item.teacher && (
                  <>
                    {" "} | <strong>المدرسة:</strong> {item.teacher}
                  </>
                )}
                {item.dueDate && (
                  <>
                    <br />
                    <strong>موعد التسليم:</strong> {item.dueDate}
                  </>
                )}
                {item.details && (
                  <>
                    <br />
                    <strong>التفاصيل:</strong> {item.details}
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => deleteHomework(item.id)}
                style={{
                  marginTop: "12px",
                  padding: "8px 14px",
                  background: "#dc2626",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                حذف
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
