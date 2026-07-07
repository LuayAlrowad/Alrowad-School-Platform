export default function StudentForm({
  form,
  editing,
  handleChange,
  handleSave,
  handleCancel,
}) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "18px",
        padding: "25px",
        marginBottom: "25px",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <h2
        style={{
          color: "#c2185b",
          marginBottom: "25px",
        }}
      >
        {editing ? "✏️ تعديل بيانات الطالبة" : "➕ إضافة طالبة جديدة"}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,minmax(250px,1fr))",
          gap: "15px",
        }}
      >
        <input
          name="studentNo"
          placeholder="الرقم المدرسي"
          value={form.studentNo}
          onChange={handleChange}
        />

        <input
          name="examNo"
          placeholder="الرقم الامتحاني"
          value={form.examNo}
          onChange={handleChange}
        />

        <input
          name="name"
          placeholder="اسم الطالبة"
          value={form.name}
          onChange={handleChange}
        />

        <select
          name="grade"
          value={form.grade}
          onChange={handleChange}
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
        />

        <input
          name="parent"
          placeholder="ولي الأمر"
          value={form.parent}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="رقم الهاتف"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          name="fees"
          placeholder="القسط"
          value={form.fees}
          onChange={handleChange}
        />

        <input
          name="year"
          placeholder="العام الدراسي"
          value={form.year}
          onChange={handleChange}
        />

        <input
          name="date"
          placeholder="تاريخ التسجيل"
          value={form.date}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="مدفوع">مدفوع</option>
          <option value="متبقي">متبقي</option>
        </select>

        <input
  type="file"
  accept="image/*"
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
            gridColumn: "1 / -1",
            resize: "vertical",
          }}
        />
              </div>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "12px",
          marginTop: "25px",
        }}
      >
        <button
          onClick={handleCancel}
          style={{
            background: "#9E9E9E",
            color: "#fff",
            border: "none",
            padding: "12px 22px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          إلغاء
        </button>

        <button
          onClick={handleSave}
          style={{
            background: "#E91E63",
            color: "#fff",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {editing ? "💾 حفظ التعديل" : "➕ إضافة الطالبة"}
        </button>
      </div>
    </div>
  );
}