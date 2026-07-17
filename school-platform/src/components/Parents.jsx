import { useEffect, useMemo, useState } from "react";

const emptyForm = {
  parentName: "",
  studentName: "",
  grade: "",
  phone: "",
  type: "استفسار",
  details: "",
  status: "جديد",
  schoolReply: "",
  follower: "",
};

export default function Parents() {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setRequests(JSON.parse(localStorage.getItem("parentRequests")) || []);
  }, []);

  const saveRequests = (items) => {
    setRequests(items);
    localStorage.setItem("parentRequests", JSON.stringify(items));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addRequest = (e) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.details.trim()) return;

    saveRequests([
      {
        ...form,
        id: Date.now(),
        date: new Date().toLocaleDateString("ar-IQ"),
      },
      ...requests,
    ]);
    setForm(emptyForm);
  };

  const updateStatus = (id, status) => {
    saveRequests(
      requests.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const deleteRequest = (id) => {
    if (window.confirm("هل تريد حذف هذا الطلب؟")) {
      saveRequests(requests.filter((item) => item.id !== id));
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return requests;
    return requests.filter((item) =>
      [item.parentName, item.studentName, item.phone, item.type, item.details]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [requests, search]);

  const inputStyle = {
    padding: "11px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "15px",
    width: "100%",
    boxSizing: "border-box",
  };

  return (
    <div style={{ padding: "28px", direction: "rtl" }}>
      <h1 style={{ marginTop: 0, color: "#1e3a8a" }}>
        👨‍👩‍👧 شؤون أولياء الأمور
      </h1>

      <div style={{ background: "#fff", padding: "20px", borderRadius: "16px", boxShadow: "0 4px 14px rgba(0,0,0,.08)" }}>
        <h2 style={{ marginTop: 0, color: "#4c1d95" }}>إضافة طلب أو ملاحظة</h2>

        <form onSubmit={addRequest}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: "12px" }}>
            <input name="parentName" value={form.parentName} onChange={handleChange} placeholder="اسم ولي الأمر *" style={inputStyle} />
            <input name="studentName" value={form.studentName} onChange={handleChange} placeholder="اسم الطالبة" style={inputStyle} />
            <input name="grade" value={form.grade} onChange={handleChange} placeholder="الصف" style={inputStyle} />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="رقم الهاتف" style={inputStyle} />
            <select name="type" value={form.type} onChange={handleChange} style={inputStyle}>
              <option>استفسار</option>
              <option>ملاحظة</option>
              <option>شكوى</option>
              <option>اقتراح</option>
              <option>طلب مقابلة</option>
              <option>أخرى</option>
            </select>
            <input name="follower" value={form.follower} onChange={handleChange} placeholder="اسم المتابع" style={inputStyle} />
          </div>

          <textarea name="details" value={form.details} onChange={handleChange} placeholder="تفاصيل الطلب أو الملاحظة *" rows="4" style={{ ...inputStyle, marginTop: "12px", resize: "vertical" }} />

          <textarea name="schoolReply" value={form.schoolReply} onChange={handleChange} placeholder="رد المدرسة" rows="3" style={{ ...inputStyle, marginTop: "12px", resize: "vertical" }} />

          <button type="submit" style={{ marginTop: "12px", padding: "12px 28px", border: "none", borderRadius: "10px", background: "linear-gradient(135deg,#4c1d95,#7e22ce)", color: "#fff", fontWeight: "bold", fontSize: "16px", cursor: "pointer" }}>
            💾 حفظ الطلب
          </button>
        </form>
      </div>

      <div style={{ background: "#fff", padding: "20px", borderRadius: "16px", boxShadow: "0 4px 14px rgba(0,0,0,.08)", marginTop: "22px" }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔎 بحث باسم ولي الأمر أو الطالبة أو الهاتف..." style={inputStyle} />

        <div style={{ overflowX: "auto", marginTop: "16px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "950px" }}>
            <thead>
              <tr style={{ background: "#eef2ff" }}>
                {["ولي الأمر", "الطالبة", "الصف", "الهاتف", "النوع", "التفاصيل", "التاريخ", "الحالة", "إجراء"].map((title) => (
                  <th key={title} style={{ padding: "12px", borderBottom: "1px solid #cbd5e1" }}>{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>{item.parentName}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>{item.studentName || "—"}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>{item.grade || "—"}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>{item.phone || "—"}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>{item.type}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0", maxWidth: "260px" }}>{item.details}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>{item.date}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>
                    <select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)} style={inputStyle}>
                      <option>جديد</option>
                      <option>قيد المتابعة</option>
                      <option>تم الرد</option>
                      <option>مغلق</option>
                    </select>
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #e2e8f0" }}>
                    <button type="button" onClick={() => deleteRequest(item.id)} style={{ border: "none", borderRadius: "8px", padding: "8px 12px", background: "#fee2e2", color: "#b91c1c", cursor: "pointer" }}>
                      🗑️ حذف
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center", padding: "25px", color: "#64748b" }}>
                    لا توجد طلبات مسجلة
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
