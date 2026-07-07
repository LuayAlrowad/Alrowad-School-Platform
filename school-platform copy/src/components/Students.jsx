import { useState, useEffect } from "react";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
  studentId: "",
  name: "",
  grade: "",
  fees: "",
  attendance: "Present",
});
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("students");
    if (saved) setStudents(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) return;

    if (editingId) {
      setStudents(students.map(s => s.id === editingId ? { ...form, id: editingId } : s));
      setEditingId(null);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }

    setForm({
      name: "",
      grade: "",
      fees: "",
      attendance: "Present",
    });
  };

  const editStudent = (student) => {
    setForm(student);
    setEditingId(student.id);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="students-page">
      <h2>Students</h2>

      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form onSubmit={submit}>
        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="grade"
          placeholder="Grade"
          value={form.grade}
          onChange={handleChange}
        />

        <input
          name="fees"
          type="number"
          placeholder="Fees"
          value={form.fees}
          onChange={handleChange}
        />

        <select
          name="attendance"
          value={form.attendance}
          onChange={handleChange}
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button type="submit">
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Grade</th>
            <th>Fees</th>
            <th>Attendance</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.grade}</td>
              <td>{student.fees}</td>
              <td>{student.attendance}</td>
              <td>
                <button onClick={() => editStudent(student)}>Edit</button>
                <button onClick={() => deleteStudent(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
