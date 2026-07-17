export default function FeesReport({
  students = [],
  payments = [],
}) {
  const totalFees = students.reduce(
    (sum, student) => sum + Number(student.fees || 0),
    0
  );

  const totalPaid = payments.reduce(
    (sum, payment) => sum + Number(payment.payment || 0),
    0
  );

  const totalRemaining = totalFees - totalPaid;

  const getStudentPaid = (studentId) =>
    payments
      .filter(
        (payment) =>
          String(payment.studentId) === String(studentId)
      )
      .reduce(
        (sum, payment) =>
          sum + Number(payment.payment || 0),
        0
      );

  return (
    <div style={{ marginTop: "25px" }}>
      <hr style={{ margin: "25px 0" }} />

      <h3>💰 تقرير الأقساط</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <SummaryCard
          title="إجمالي الأقساط"
          value={totalFees}
          background="#dbeafe"
          color="#2563eb"
        />

        <SummaryCard
          title="المدفوع"
          value={totalPaid}
          background="#dcfce7"
          color="#16a34a"
        />

        <SummaryCard
          title="المتبقي"
          value={totalRemaining}
          background="#fee2e2"
          color="#dc2626"
        />
      </div>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
            background: "#fff",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 2px 10px rgba(0,0,0,.08)",
          }}
        >
          <thead
            style={{
              background: "#16a34a",
              color: "#fff",
            }}
          >
            <tr>
              <th style={cellStyle}>الطالبة</th>
              <th style={cellStyle}>القسط الكلي</th>
              <th style={cellStyle}>إجمالي المدفوع</th>
              <th style={cellStyle}>المتبقي</th>
              <th style={cellStyle}>الحالة</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td style={cellStyle} colSpan="5">
                  لا توجد طالبات
                </td>
              </tr>
            ) : (
              students.map((student) => {
                const fees = Number(student.fees || 0);
                const paid = getStudentPaid(student.id);
                const remaining = fees - paid;

                let status = "غير مدفوع";

                if (fees > 0 && remaining <= 0) {
                  status = "مكتمل";
                } else if (paid > 0) {
                  status = "مدفوع جزئياً";
                }

                return (
                  <tr key={student.id}>
                    <td style={cellStyle}>{student.name}</td>

                    <td style={cellStyle}>
                      {fees.toLocaleString()} د.ع
                    </td>

                    <td
                      style={{
                        ...cellStyle,
                        color: "#16a34a",
                        fontWeight: "bold",
                      }}
                    >
                      {paid.toLocaleString()} د.ع
                    </td>

                    <td
                      style={{
                        ...cellStyle,
                        color:
                          remaining > 0 ? "#dc2626" : "#16a34a",
                        fontWeight: "bold",
                      }}
                    >
                      {Math.max(0, remaining).toLocaleString()} د.ع
                    </td>

                    <td
                      style={{
                        ...cellStyle,
                        fontWeight: "bold",
                        color:
                          status === "مكتمل"
                            ? "#16a34a"
                            : status === "مدفوع جزئياً"
                            ? "#d97706"
                            : "#dc2626",
                      }}
                    >
                      {status}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  background,
  color,
}) {
  return (
    <div
      style={{
        background,
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
        border: `2px solid ${color}`,
      }}
    >
      <h4>{title}</h4>

      <h2 style={{ color }}>
        {Number(value || 0).toLocaleString()} د.ع
      </h2>
    </div>
  );
}

const cellStyle = {
  padding: "10px",
  borderBottom: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};
