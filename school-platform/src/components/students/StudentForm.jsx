import { useEffect, useState } from "react";

export default function StudentForm({
  form,
  editing,
  handleChange,
  handleSave,
  handleCancel,
}) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fieldStyle = {
    width: "100%",
    boxSizing: "border-box",
    minWidth: 0,
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "18px",
        padding: isMobile ? "14px" : "25px",
        marginBottom: isMobile ? "14px" : "25px",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <h2
        style={{
          color: "#c2185b",
          marginBottom: isMobile ? "15px" : "25px",
          fontSize: isMobile ? "20px" : undefined,
          textAlign: isMobile ? "center" : "right",
        }}
      >
        {editing ? "✏️ تعديل بيانات الطالبة" : "➕ إضافة طالبة جديدة"}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(250px, 1fr))",
          gap: isMobile ? "10px" : "15px",
        }}
      >
        <input
          name="studentNo"
          placeholder="الرقم المدرسي"
          value={form.studentNo}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          name="examNo"
          placeholder="الرقم الامتحاني"
          value={form.examNo}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          name="name"
          placeholder="اسم الطالبة"
          value={form.name}
          onChange={handleChange}
          style={fieldStyle}
        />

        <select
          name="grade"
          value={form.grade}
          onChange={handleChange}
          style={fieldStyle}
        >
          <option value="">اختر المرحلة</option>

          <option>الأول المتوسط</option>
          <option>الثاني المتوسط</option>
          <option>الثالث المتوسط</option>

          <option>الرابع العلمي</option>
          <option>الخامس العلمي</option>
          <option>السادس العلمي</option>

          <option>الرابع الأدبي</option>
          <option>الخامس الأدبي</option>
          <option>السادس الأدبي</option>
        </select>

        <input
          name="section"
          placeholder="الشعبة"
          value={form.section}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          name="parent"
          placeholder="ولي الأمر"
          value={form.parent}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          name="phone"
          placeholder="رقم الهاتف"
          value={form.phone}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          type="number"
          min="0"
          name="fees"
          placeholder="القسط"
          value={form.fees}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          name="year"
          placeholder="العام الدراسي"
          value={form.year}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          style={fieldStyle}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          style={fieldStyle}
        >
          <option value="مدفوع">مدفوع</option>
          <option value="متبقي">متبقي</option>
        </select>

        <input
  type="file"
  accept="image/*"
  style={fieldStyle}
  onChange={(e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      handleChange({
        target: {
          name: "image",
          value: reader.result,
        },
      });
    };

    reader.readAsDataURL(file);
  }}
/>

        <textarea
          name="notes"
          placeholder="ملاحظات"
          value={form.notes}
          onChange={handleChange}
          rows={4}
          style={{
            ...fieldStyle,
            gridColumn: "1 / -1",
            resize: "vertical",
          }}
        />
              </div>

      <div
        style={{
          display: "flex",
          justifyContent: isMobile ? "stretch" : "flex-end",
          flexDirection: isMobile ? "column-reverse" : "row",
          gap: isMobile ? "8px" : "12px",
          marginTop: isMobile ? "15px" : "25px",
        }}
      >
        <button
          type="button"
          onClick={handleCancel}
          style={{
            background: "#9E9E9E",
            color: "#fff",
            border: "none",
            padding: "12px 22px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
            width: isMobile ? "100%" : "auto",
          }}
        >
          إلغاء
        </button>

        <button
          type="button"
          onClick={handleSave}
          style={{
            background: "#E91E63",
            color: "#fff",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
            width: isMobile ? "100%" : "auto",
          }}
        >
          {editing ? "💾 حفظ التعديل" : "➕ إضافة الطالبة"}
        </button>
      </div>
    </div>
  );
}