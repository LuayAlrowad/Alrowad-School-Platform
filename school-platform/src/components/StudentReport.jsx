export default function StudentReport({ students }) {
  return (
    <>
      <hr style={{ margin: "25px 0" }} />

      <h3>👩‍🎓 تقرير الطالبات</h3>

      <table
        border="1"
        cellPadding="8"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>الاسم</th>
            <th>المرحلة</th>
            <th>الشعبة</th>
            <th>ولي الأمر</th>
            <th>الهاتف</th>
            <th>الحالة</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6">لا توجد طالبات</td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.grade}</td>
                <td>{s.section}</td>
                <td>{s.parent}</td>
                <td>{s.phone}</td>
                <td>{s.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}