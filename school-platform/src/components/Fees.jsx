import { useEffect, useState } from "react";

export default function Fees() {
  const [students, setStudents] = useState([]);
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  const empty = {
    studentId: "",
    studentName: "",
    totalFees: 0,
    paid: 0,
    remaining: 0,
    payment: "",
    paymentDate: "",
    notes: "",
  };

  const [form, setForm] = useState(empty);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const loadData = () => {
      setStudents(
        JSON.parse(localStorage.getItem("students")) || []
      );
      setPayments(
        JSON.parse(localStorage.getItem("fees")) || []
      );
    };

    loadData();
    window.addEventListener("focus", loadData);

    return () => {
      window.removeEventListener("focus", loadData);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("fees", JSON.stringify(payments));
  }, [payments]);

  const getStudentPaid = (studentId, paymentList = payments) =>
    paymentList
      .filter(
        (payment) =>
          String(payment.studentId) === String(studentId)
      )
      .reduce(
        (sum, payment) => sum + Number(payment.payment || 0),
        0
      );

  const selectStudent = (e) => {
    const student = students.find(
      (item) => String(item.id) === String(e.target.value)
    );

    if (!student) {
      setForm(empty);
      return;
    }

    const totalFees = Number(student.fees || 0);
    const paid = getStudentPaid(student.id);

    setForm({
      ...empty,
      studentId: student.id,
      studentName: student.name,
      totalFees,
      paid,
      remaining: totalFees - paid,
    });
  };

  const change = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const savePayment = () => {
    if (!form.studentId || form.payment === "") {
      alert("اختر الطالبة وأدخل مبلغ الدفعة");
      return;
    }

    const payment = Number(form.payment);

    if (payment <= 0) {
      alert("أدخل مبلغ دفعة صحيح");
      return;
    }

    if (payment > form.remaining) {
      alert("مبلغ الدفعة أكبر من المبلغ المتبقي");
      return;
    }

    const record = {
      id: Date.now(),
      studentId: form.studentId,
      studentName: form.studentName,
      totalFees: Number(form.totalFees || 0),
      payment,
      paymentDate: form.paymentDate,
      notes: form.notes,
    };

    const newPayments = [...payments, record];
    const paid = getStudentPaid(form.studentId, newPayments);
    const remaining = Number(form.totalFees || 0) - paid;

    setPayments(newPayments);

    setForm((current) => ({
      ...current,
      paid,
      remaining,
      payment: "",
      paymentDate: "",
      notes: "",
    }));
  };

  const removePayment = (id) => {
    if (!window.confirm("حذف الدفعة؟")) return;

    const newPayments = payments.filter(
      (payment) => payment.id !== id
    );

    setPayments(newPayments);

    if (form.studentId) {
      const paid = getStudentPaid(
        form.studentId,
        newPayments
      );

      setForm((current) => ({
        ...current,
        paid,
        remaining:
          Number(current.totalFees || 0) - paid,
      }));
    }
  };

  const filtered = payments.filter((payment) =>
    String(payment.studentName || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getPaymentRemaining = (payment) => {
    const studentPayments = payments
      .filter(
        (item) =>
          String(item.studentId) ===
            String(payment.studentId) &&
          Number(item.id) <= Number(payment.id)
      )
      .reduce(
        (sum, item) => sum + Number(item.payment || 0),
        0
      );

    return Number(payment.totalFees || 0) - studentPayments;
  };

  return (
    <div style={{ padding: isMobile ? 12 : 20, boxSizing: "border-box", width: "100%" }}>
      <h2>💰 إدارة الأقساط</h2>

      <input
        type="text"
        placeholder="بحث باسم الطالبة..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 15,
          border: "1px solid #cbd5e1",
          borderRadius: 8,
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <select
          onChange={selectStudent}
          value={form.studentId}
          style={inputStyle}
        >
          <option value="">اختر الطالبة</option>

          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>

        <div
          style={{
            gridColumn: "1 / -1",
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(3, minmax(0, 1fr))" : "repeat(3, 1fr)",
            gap: isMobile ? 6 : 10,
          }}
        >
          <SummaryCard
            title="💰 القسط الكلي"
            value={form.totalFees}
            background="#dbeafe"
            border="#2563eb"
            compact={isMobile}
          />

          <SummaryCard
            title="✅ المدفوع"
            value={form.paid}
            background="#dcfce7"
            border="#16a34a"
            compact={isMobile}
          />

          <SummaryCard
            title="❌ المتبقي"
            value={form.remaining}
            background="#fee2e2"
            border="#dc2626"
            compact={isMobile}
          />
        </div>

        <input
          type="number"
          min="0"
          name="payment"
          placeholder="💵 مبلغ الدفعة"
          value={form.payment}
          onChange={change}
          style={inputStyle}
        />

        <input
          type="date"
          name="paymentDate"
          value={form.paymentDate}
          onChange={change}
          style={inputStyle}
        />

        <input
          type="text"
          name="notes"
          placeholder="ملاحظات"
          value={form.notes}
          onChange={change}
          style={inputStyle}
        />

        <button
          onClick={savePayment}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            padding: "12px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(37,99,235,.3)",
          }}
        >
          💾 حفظ الدفعة
        </button>
      </div>

      {isMobile ? (
        <div style={{ display: "grid", gap: 10 }}>
          {filtered.length === 0 ? (
            <div style={mobileCardStyle}>لا توجد دفعات</div>
          ) : (
            filtered.map((payment) => (
              <div key={payment.id} style={mobileCardStyle}>
                <h3 style={{ margin: "0 0 10px", color: "#2563eb" }}>👩‍🎓 {payment.studentName}</h3>
                <div style={mobileInfoStyle}>
                  <span><b>القسط الكلي:</b> {Number(payment.totalFees || 0).toLocaleString()} د.ع</span>
                  <span><b>الدفعة:</b> {Number(payment.payment || 0).toLocaleString()} د.ع</span>
                  <span><b>التاريخ:</b> {payment.paymentDate || "-"}</span>
                  <span><b>المتبقي:</b> {getPaymentRemaining(payment).toLocaleString()} د.ع</span>
                  <span style={{ gridColumn: "1 / -1" }}><b>ملاحظات:</b> {payment.notes || "-"}</span>
                </div>
                <button onClick={() => removePayment(payment.id)} style={deleteButtonStyle}>🗑️ حذف الدفعة</button>
              </div>
            ))
          )}
        </div>
      ) : (
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 2px 10px rgba(0,0,0,.08)",
          }}
        >
          <thead
            style={{
              background: "#2563eb",
              color: "white",
            }}
          >
            <tr>
              <th style={cellStyle}>الطالبة</th>
              <th style={cellStyle}>القسط الكلي</th>
              <th style={cellStyle}>الدفعة</th>
              <th style={cellStyle}>التاريخ</th>
              <th style={cellStyle}>المتبقي</th>
              <th style={cellStyle}>ملاحظات</th>
              <th style={cellStyle}>إجراء</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td style={cellStyle} colSpan="7">
                  لا توجد دفعات
                </td>
              </tr>
            ) : (
              filtered.map((payment) => (
                <tr key={payment.id}>
                  <td style={cellStyle}>
                    {payment.studentName}
                  </td>
                  <td style={cellStyle}>
                    {Number(
                      payment.totalFees || 0
                    ).toLocaleString()}{" "}
                    د.ع
                  </td>
                  <td style={cellStyle}>
                    {Number(
                      payment.payment || 0
                    ).toLocaleString()}{" "}
                    د.ع
                  </td>
                  <td style={cellStyle}>
                    {payment.paymentDate || "-"}
                  </td>
                  <td style={cellStyle}>
                    {getPaymentRemaining(
                      payment
                    ).toLocaleString()}{" "}
                    د.ع
                  </td>
                  <td style={cellStyle}>
                    {payment.notes || "-"}
                  </td>
                  <td style={cellStyle}>
                    <button
                      onClick={() =>
                        removePayment(payment.id)
                      }
                      style={{
                        background: "#dc2626",
                        color: "#fff",
                        border: "none",
                        padding: "7px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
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
      )}
    </div>
  );
}

function SummaryCard({
  title,
  value,
  background,
  border,
  compact = false,
}) {
  return (
    <div
      style={{
        background,
        border: `2px solid ${border}`,
        borderRadius: "10px",
        padding: compact ? "7px 4px" : "15px",
        minHeight: compact ? "66px" : undefined,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        boxSizing: "border-box",
      }}
    >
      <h4
        style={{
          margin: compact ? "0 0 5px" : undefined,
          fontSize: compact ? "11px" : undefined,
        }}
      >
        {title}
      </h4>
      <h2
        style={{
          color: border,
          margin: compact ? 0 : undefined,
          fontSize: compact ? "15px" : undefined,
          lineHeight: compact ? 1.2 : undefined,
        }}
      >
        {Number(value || 0).toLocaleString()} د.ع
      </h2>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const cellStyle = {
  padding: "10px",
  textAlign: "center",
  borderBottom: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};


const mobileCardStyle = {
  background: "#fff",
  borderRadius: "14px",
  padding: "14px",
  boxShadow: "0 4px 12px rgba(0,0,0,.08)",
  borderTop: "3px solid #2563eb",
};

const mobileInfoStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "9px",
  fontSize: "13px",
  lineHeight: 1.7,
};

const deleteButtonStyle = {
  width: "100%",
  marginTop: "12px",
  background: "#dc2626",
  color: "#fff",
  border: "none",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};
