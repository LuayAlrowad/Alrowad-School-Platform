import { useEffect, useState } from "react";

export default function Fees() {
  const [students, setStudents] = useState([]);
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");

  const empty = {
    id: "",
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
    const s = JSON.parse(localStorage.getItem("students")) || [];
    const p = JSON.parse(localStorage.getItem("fees")) || [];

    setStudents(s);
    setPayments(p);
  }, []);

  useEffect(() => {
    localStorage.setItem("fees", JSON.stringify(payments));
  }, [payments]);

  const selectStudent = (e) => {
    const student = students.find(
      (s) => s.id === Number(e.target.value)
    );

    if (!student) return;

    const total = Number(student.fees || 0);

    const paid = payments
      .filter((p) => p.studentId === student.id)
      .reduce((sum, p) => sum + Number(p.payment), 0);

    setForm({
      ...form,
      studentId: student.id,
      studentName: student.name,
      totalFees: total,
      paid,
      remaining: total - paid,
    });
  };

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
    const savePayment = () => {
    if (!form.studentId || !form.payment) {
      alert("اختر الطالبة وأدخل مبلغ الدفعة");
      return;
    }

    const payment = Number(form.payment);

    const record = {
      id: Date.now(),
      studentId: form.studentId,
      studentName: form.studentName,
      totalFees: form.totalFees,
      payment,
      paymentDate: form.paymentDate,
      notes: form.notes,
    };

    const newPayments = [...payments, record];
setPayments(newPayments);

const paid = newPayments
  .filter((p) => p.studentId === form.studentId)
  .reduce((sum, p) => sum + Number(p.payment), 0);

setForm({
  ...empty,
  studentId: form.studentId,
  studentName: form.studentName,
  totalFees: form.totalFees,
  paid,
  remaining: form.totalFees - paid,
});
    setForm(empty);
  };

  const removePayment = (id) => {
    if (window.confirm("حذف الدفعة؟")) {
      setPayments(payments.filter((p) => p.id !== id));
    }
  };

  const filtered = payments.filter((p) =>
    p.studentName.toLowerCase().includes(search.toLowerCase())
  );
    return (
    <div style={{ padding: 20 }}>
      <h2>إدارة الأقساط</h2>

      <input
        type="text"
        placeholder="بحث باسم الطالبة..."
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
        <select onChange={selectStudent} value={form.studentId}>
          <option value="">اختر الطالبة</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <div
  style={{
    background: "#dbeafe",
    border: "2px solid #2563eb",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
  }}
>
  <h4>💰 القسط الكلي</h4>

  <h2 style={{ color: "#2563eb" }}>
    {Number(form.totalFees).toLocaleString()} د.ع
  </h2>
</div>

        <div
  style={{
    background: "#dcfce7",
    border: "2px solid #16a34a",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
  }}
>
  <h4>✅ المدفوع</h4>

  <h2 style={{ color: "#16a34a" }}>
    {Number(form.paid).toLocaleString()} د.ع
  </h2>
</div>

        <div
  style={{
    background: "#fee2e2",
    border: "2px solid #dc2626",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
  }}
>
  <h4>❌ المتبقي</h4>

  <h2 style={{ color: "#dc2626" }}>
    {Number(form.remaining).toLocaleString()} د.ع
  </h2>
</div>

        <input
  type="number"
  name="payment"
  placeholder="💵 مبلغ الدفعة"
  value={form.payment}
  onChange={change}
  style={{
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  }}
/>

        <input
          type="date"
          name="paymentDate"
          value={form.paymentDate}
          onChange={change}
        />

        <input
          type="text"
          name="notes"
          placeholder="ملاحظات"
          value={form.notes}
          onChange={change}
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
    boxShadow: "0 4px 10px rgba(37,99,235,0.3)",
  }}
>
  💾 حفظ الدفعة
</button>
      </div>
           <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  }}
> 
        <thead
  style={{
    background: "#2563eb",
    color: "white",
  }}
>
          <tr>
            <th>الطالبة</th>
            <th>القسط الكلي</th>
            <th>الدفعة</th>
            <th>التاريخ</th>
            <th>المتبقي</th>
            <th>ملاحظات</th>
            <th>إجراء</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.studentName}</td>
              <td>{Number(p.totalFees).toLocaleString()} د.ع</td>
              <td>{Number(p.payment).toLocaleString()} د.ع</td>
              <td>{p.paymentDate}</td>
              <td>
  {(p.totalFees - p.payment).toLocaleString()} د.ع
</td>
              <td>{p.notes}</td>
              <td>
                <button onClick={() => removePayment(p.id)}>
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