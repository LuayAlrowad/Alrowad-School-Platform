import { useEffect, useState } from "react";

const emptyTeacher = {
  name: "",
  subject: "",
  specialty: "",
  phone: "",
  email: "",
  salary: "",
  hireDate: "",
};

const loadTeachers = () => {
  try {
    return JSON.parse(localStorage.getItem("teachers")) || [];
  } catch {
    return [];
  }
};

export default function Teachers() {
  const [teachers, setTeachers] = useState(loadTeachers);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyTeacher);

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const saveTeacher = () => {
    if (!form.name.trim() || !form.subject.trim() || !form.phone.trim()) {
      alert("أدخل اسم المدرسة والمادة ورقم الهاتف");
      return;
    }

    if (editingId !== null) {
      setTeachers((current) =>
        current.map((teacher) =>
          teacher.id === editingId
            ? { ...teacher, ...form }
            : teacher
        )
      );
      setEditingId(null);
    } else {
      setTeachers((current) => [
        ...current,
        {
          id: Date.now(),
          ...form,
        },
      ]);
    }

    setForm(emptyTeacher);
  };

  const editTeacher = (teacher) => {
    setForm({
      name: teacher.name || "",
      subject: teacher.subject || "",
      specialty: teacher.specialty || "",
      phone: teacher.phone || "",
      email: teacher.email || "",
      salary: teacher.salary || "",
      hireDate: teacher.hireDate || "",
    });

    setEditingId(teacher.id);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyTeacher);
  };

  const deleteTeacher = (id) => {
    if (!window.confirm("حذف بيانات المدرسة؟")) return;

    setTeachers((current) =>
      current.filter((teacher) => teacher.id !== id)
    );

    if (editingId === id) {
      cancelEdit();
    }
  };

  const normalizedSearch = search.trim().toLowerCase();

  const filteredTeachers = teachers.filter((teacher) =>
    [
      teacher.name,
      teacher.subject,
      teacher.specialty,
      teacher.phone,
      teacher.email,
    ].some((value) =>
      String(value || "").toLowerCase().includes(normalizedSearch)
    )
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>👩‍🏫 إدارة المدرسات</h2>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px",
          }}
        >
          <TeacherInput
            name="name"
            placeholder="اسم المدرسة"
            value={form.name}
            onChange={handleChange}
          />

          <TeacherInput
            name="subject"
            placeholder="المادة"
            value={form.subject}
            onChange={handleChange}
          />

          <TeacherInput
            name="specialty"
            placeholder="الاختصاص"
            value={form.specialty}
            onChange={handleChange}
          />

          <TeacherInput
            name="phone"
            placeholder="رقم الهاتف"
            value={form.phone}
            onChange={handleChange}
          />

          <TeacherInput
            type="email"
            name="email"
            placeholder="البريد الإلكتروني"
            value={form.email}
            onChange={handleChange}
          />

          <TeacherInput
            type="number"
            name="salary"
            placeholder="الراتب"
            value={form.salary}
            onChange={handleChange}
          />

          <TeacherInput
            type="date"
            name="hireDate"
            value={form.hireDate}
            onChange={handleChange}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={saveTeacher}
            style={{
              padding: "10px 20px",
              backgroundColor:
                editingId !== null ? "#f59e0b" : "#16a34a",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {editingId !== null ? "💾 حفظ التعديل" : "➕ إضافة"}
          </button>

          {editingId !== null && (
            <button
              onClick={cancelEdit}
              style={{
                padding: "10px 20px",
                backgroundColor: "#64748b",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              إلغاء
            </button>
          )}
        </div>
      </div>

      <input
        type="text"
        placeholder="🔍 البحث عن مدرسة..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: "10px",
          marginBottom: "20px",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
        }}
      />

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: "950px",
            borderCollapse: "collapse",
            textAlign: "center",
            background: "#fff",
          }}
        >
          <thead>
            <tr style={{ background: "#E91E63", color: "#fff" }}>
              <th style={cellStyle}>الاسم</th>
              <th style={cellStyle}>المادة</th>
              <th style={cellStyle}>الاختصاص</th>
              <th style={cellStyle}>الهاتف</th>
              <th style={cellStyle}>البريد</th>
              <th style={cellStyle}>الراتب</th>
              <th style={cellStyle}>تاريخ التعيين</th>
              <th style={cellStyle}>إجراء</th>
            </tr>
          </thead>

          <tbody>
            {filteredTeachers.length === 0 ? (
              <tr>
                <td colSpan="8" style={cellStyle}>
                  لا توجد بيانات مدرسات
                </td>
              </tr>
            ) : (
              filteredTeachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td style={cellStyle}>{teacher.name}</td>
                  <td style={cellStyle}>{teacher.subject}</td>
                  <td style={cellStyle}>{teacher.specialty || "-"}</td>
                  <td style={cellStyle}>{teacher.phone}</td>
                  <td style={cellStyle}>{teacher.email || "-"}</td>
                  <td style={cellStyle}>{teacher.salary || "-"}</td>
                  <td style={cellStyle}>{teacher.hireDate || "-"}</td>
                  <td style={cellStyle}>
                    <button onClick={() => editTeacher(teacher)}>
                      تعديل
                    </button>

                    <button
                      onClick={() => deleteTeacher(teacher.id)}
                      style={{ marginRight: "10px" }}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TeacherInput({
  type = "text",
  name,
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: "10px",
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
      }}
    />
  );
}

const cellStyle = {
  padding: "10px",
  border: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};
