export default function StudentTable({
  students,
  onEdit,
  onDelete,
  onProfile,
}) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead
          style={{
            background: "#c2185b",
            color: "#fff",
          }}
        >
          <tr>
            <th style={th}>الاسم</th>
            <th style={th}>الرقم الامتحاني</th>
            <th style={th}>المرحلة</th>
            <th style={th}>الشعبة</th>
            <th style={th}>ولي الأمر</th>
            <th style={th}>الهاتف</th>
            <th style={th}>الحالة</th>
            <th style={th}>الإجراءات</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td style={td}>{student.name}</td>
              <td style={td}>{student.examNo}</td>
              <td style={td}>{student.grade}</td>
              <td style={td}>{student.section}</td>
              <td style={td}>{student.parent}</td>
              <td style={td}>{student.phone}</td>

              <td style={td}>
                <span
                  style={{
                    color:
                      student.status === "مدفوع"
                        ? "green"
                        : "red",
                    fontWeight: "bold",
                  }}
                >
                  {student.status}
                </span>
              </td>

              <td style={td}>
  <div
    style={{
      display: "flex",
      gap: "6px",
      justifyContent: "center",
      flexWrap: "wrap",
    }}
  >
    <button onClick={() => onEdit(student)}>✏️</button>

    <button
  title="ملف الطالبة"
  onClick={() => onProfile(student)}
>
  👤
</button>

    <button title="التقرير">📄</button>

    <button title="الأقساط">💰</button>

    <button title="الحضور">📅</button>

    <button
      onClick={() => onDelete(student.id)}
      style={{
        color: "red",
      }}
    >
      🗑️
    </button>
  </div>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  padding: "14px",
  textAlign: "center",
};

const td = {
  padding: "12px",
  textAlign: "center",
  borderBottom: "1px solid #eee",
};