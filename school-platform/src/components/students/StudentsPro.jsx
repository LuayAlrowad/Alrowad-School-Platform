import { useEffect, useMemo, useState } from "react";

import StudentHeader from "./StudentHeader";
import StudentStats from "./StudentStats";
import StudentSearch from "./StudentSearch";
import StudentActions from "./StudentActions";
import StudentForm from "./StudentForm";
import StudentTable from "./StudentTable";

import StudentProfile from "./StudentProfile";
export default function StudentsPro() {
  const emptyStudent = {
    id: "",
    image: "",
    studentNo: "",
    examNo: "",
    name: "",
    grade: "",
    section: "",
    parent: "",
    phone: "",
    fees: "",
    status: "متبقي",
    notes: "",
    date: "",
    year: "2026-2027",
  };

  const [students, setStudents] = useState(() => {
    try {
      const data = localStorage.getItem("students");
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });
  const [form, setForm] = useState(emptyStudent);
  const [editing, setEditing] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);
    const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    if (!form.name || !form.grade) {
      alert("يرجى إدخال اسم الطالبة والمرحلة.");
      return;
    }

    if (editing) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === form.id ? form : student
        )
      );
    } else {
      setStudents((prev) => [
        ...prev,
        {
          ...form,
          id: Date.now(),
        },
      ]);
    }

    setForm(emptyStudent);
    setEditing(false);
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditing(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("هل تريد حذف الطالبة؟")) {
      setStudents((prev) =>
        prev.filter((student) => student.id !== id)
      );
    }
  };

  const handleCancel = () => {
    setForm(emptyStudent);
    setEditing(false);
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const text = search.toLowerCase();

      return (
        student.name?.toLowerCase().includes(text) ||
        student.examNo?.toLowerCase().includes(text) ||
        student.grade?.toLowerCase().includes(text)
      );
    });
  }, [students, search]);

  const totalStudents = students.length;

  const paidStudents = students.filter(
    (s) => s.status === "مدفوع"
  ).length;

  const remainingStudents = students.filter(
    (s) => s.status === "متبقي"
  ).length;

  const gradesCount = [
    ...new Set(students.map((s) => s.grade)),
  ].filter(Boolean).length;
    return (
    <div
      id="students-scroll-container"
      style={{
        padding: isMobile ? "8px" : 20,
        height: isMobile ? "calc(100vh - 58px)" : "auto",
        overflowY: isMobile ? "auto" : "visible",
        overflowX: "hidden",
        WebkitOverflowScrolling: "touch",
        boxSizing: "border-box",
        scrollBehavior: "smooth",
      }}
    >
      <StudentHeader />

      <StudentStats
        totalStudents={totalStudents}
        paidStudents={paidStudents}
        remainingStudents={remainingStudents}
        gradesCount={gradesCount}
      />

      <StudentSearch
        search={search}
        setSearch={setSearch}
      />

      <StudentActions
        onAdd={() => {
          setForm(emptyStudent);
          setEditing(false);
        }}
        onPrint={() => window.print()}
      />

      <StudentForm
        form={form}
        editing={editing}
        handleChange={handleChange}
        handleSave={handleSave}
        handleCancel={handleCancel}
      />

      <StudentTable
        students={filteredStudents}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onProfile={(student) => setSelectedStudent(student)}
      />
     {selectedStudent && (
  <StudentProfile
    student={selectedStudent}
    onClose={() => setSelectedStudent(null)}
  />
)}
    </div>
  );
}