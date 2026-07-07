import { useState, useEffect } from "react";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
  name: "",
  subject: "",
  specialty: "",
  phone: "",
  email: "",
  salary: "",
  hireDate: "",
});

  useEffect(() => {
    const savedTeachers = localStorage.getItem("teachers");
    if (savedTeachers) {
      setTeachers(JSON.parse(savedTeachers));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addTeacher = () => {
    if (!form.name || !form.subject || !form.phone) {
      alert("املأ جميع الحقول");
      return;
    }

    if (editingId !== null) {
      setTeachers(
        filteredTeachers.map((teacher) =>
          teacher.id === editingId
            ? { ...teacher, ...form }
            : teacher
        )
      );

      setEditingId(null);
    } else {
      setTeachers([
        ...teachers,
        {
          id: Date.now(),
          ...form,
        },
      ]);
    }

    setForm({
  name: "",
  subject: "",
  specialty: "",
  phone: "",
  email: "",
  salary: "",
  hireDate: "",
});
  };
    const deleteTeacher = (id) => {
    setTeachers(teachers.filter((teacher) => teacher.id !== id));
  };
const filteredTeachers = teachers.filter((teacher) =>
  teacher.name.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div style={{ padding: "20px" }}>
      <h2>👩‍🏫 إدارة المدرسات</h2>
<input
  type="text"
  placeholder="🔍 البحث عن مدرسة..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
  }}
/>
      <input
        type="text"
        name="name"
        placeholder="اسم المدرسة"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="subject"
        placeholder="المادة"
        value={form.subject}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />

      <input
        type="text"
        name="phone"
        placeholder="رقم الهاتف"
        value={form.phone}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />
     <input
  name="specialty"
  placeholder="الاختصاص"
  value={form.specialty}
  onChange={handleChange}
/>

<input
  name="email"
  placeholder="البريد الإلكتروني"
  value={form.email}
  onChange={handleChange}
/>

<input
  name="salary"
  type="number"
  placeholder="الراتب"
  value={form.salary}
  onChange={handleChange}
/>

<input
  name="hireDate"
  type="date"
  value={form.hireDate}
  onChange={handleChange}
/> 

      <button
  onClick={addTeacher}
  style={{
    marginLeft: "10px",
    padding: "10px 20px",
    backgroundColor: editingId !== null ? "#f59e0b" : "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  {editingId !== null ? "💾 حفظ التعديل" : "➕ إضافة"}
</button>

      <hr style={{ margin: "30px 0" }} />
      
<input
  type="text"
  placeholder="🔍 البحث عن مدرسة..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    marginBottom: "20px",
    width: "300px",
    padding: "8px",
  }}
/>
      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>الاسم</th>
<th>المادة</th>
<th>الاختصاص</th>
<th>الهاتف</th>
<th>البريد</th>
<th>الراتب</th>
<th>تاريخ التعيين</th>
<th>إجراء</th>
          </tr>
        </thead>
<tbody>
  {teachers
  .filter(
    (teacher) =>
      teacher.name.includes(search) ||
      teacher.subject.includes(search) ||
      teacher.phone.includes(search)
  )
  .map((teacher, index) => (
    <tr key={teacher.id}>
       
      <td>{teacher.name}</td>
<td>{teacher.subject}</td>
<td>{teacher.specialty}</td>
<td>{teacher.phone}</td>
<td>{teacher.email}</td>
<td>{teacher.salary}</td>
<td>{teacher.hireDate}</td>

      <td>
        <button
          onClick={() => {
            setForm({
              name: teacher.name,
              subject: teacher.subject,
              phone: teacher.phone,
            });
            setEditingId(teacher.id);
          }}
        >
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
  ))}
</tbody>
      </table>
    </div>
  );
}