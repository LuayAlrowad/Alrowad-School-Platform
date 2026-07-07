import { useEffect, useState } from "react";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");

  const empty = {
    id: "",
    name: "",
    subject: "",
    phone: "",
    address: "",
    qualification: "",
    salary: "",
    notes: "",
  };

  const [form, setForm] = useState(empty);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("teachers")) || [];
    setTeachers(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
    const saveTeacher = () => {
    if (!form.name || !form.subject) {
      alert("أدخل اسم المدرسة والمادة");
      return;
    }

    const record = {
      ...form,
      id: Date.now(),
    };

    setTeachers([...teachers, record]);
    setForm(empty);
  };

  const removeTeacher = (id) => {
    if (window.confirm("حذف المدرسة؟")) {
      setTeachers(teachers.filter((t) => t.id !== id));
    }
  };

  const filtered = teachers.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );
    return (
    <div style={{ padding: 20 }}>
      <h2>إدارة المدرسات</h2>

      <input
        type="text"
        placeholder="بحث باسم المدرسة..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 15 }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <input
          name="name"
          placeholder="اسم المدرسة"
          value={form.name}
          onChange={change}
        />

        <input
          name="subject"
          placeholder="المادة"
          value={form.subject}
          onChange={change}
        />

        <input
          name="phone"
          placeholder="رقم الهاتف"
          value={form.phone}
          onChange={change}
        />

        <input
          name="qualification"
          placeholder="التحصيل الدراسي"
          value={form.qualification}
          onChange={change}
        />

        <input
          name="salary"
          placeholder="الراتب"
          value={form.salary}
          onChange={change}
        />

        <input
          name="address"
          placeholder="العنوان"
          value={form.address}
          onChange={change}
        />

        <input
          name="notes"
          placeholder="ملاحظات"
          value={form.notes}
          onChange={change}
        />

        <button onClick={saveTeacher}>
          حفظ المدرسة
        </button>
      </div>
            <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>الاسم</th>
            <th>المادة</th>
            <th>الهاتف</th>
            <th>التحصيل</th>
            <th>الراتب</th>
            <th>العنوان</th>
            <th>إجراء</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id}>
              <td>{t.name}</td>
              <td>{t.subject}</td>
              <td>{t.phone}</td>
              <td>{t.qualification}</td>
              <td>{t.salary}</td>
              <td>{t.address}</td>
              <td>
                <button onClick={() => removeTeacher(t.id)}>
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