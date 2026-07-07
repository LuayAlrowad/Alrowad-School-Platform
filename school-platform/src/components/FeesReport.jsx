export default function FeesReport({ students, payments }) {
  const totalFees = students.reduce(
    (sum, s) => sum + Number(s.fees || 0),
    0
  );

  const totalPaid = payments.reduce(
    (sum, p) => sum + Number(p.payment || 0),
    0
  );

  const totalRemaining = totalFees - totalPaid;

  return (
    <>
      <hr style={{ margin: "25px 0" }} />

      <h3>💰 تقرير الأقساط</h3>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "#dbeafe",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h4>إجمالي الأقساط</h4>
          <h2>{totalFees.toLocaleString()} د.ع</h2>
        </div>

        <div
          style={{
            flex: 1,
            background: "#dcfce7",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h4>المدفوع</h4>
          <h2>{totalPaid.toLocaleString()} د.ع</h2>
        </div>

        <div
          style={{
            flex: 1,
            background: "#fee2e2",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h4>المتبقي</h4>
          <h2>{totalRemaining.toLocaleString()} د.ع</h2>
        </div>
      </div>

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
            <th>الطالبة</th>
            <th>القسط الكلي</th>
            <th>إجمالي المدفوع</th>
            <th>المتبقي</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            const paid = payments
              .filter((p) => p.studentId === student.id)
              .reduce((sum, p) => sum + Number(p.payment), 0);

            const remaining = Number(student.fees || 0) - paid;

            return (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{Number(student.fees || 0).toLocaleString()} د.ع</td>
                <td>{paid.toLocaleString()} د.ع</td>
                <td>{remaining.toLocaleString()} د.ع</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}