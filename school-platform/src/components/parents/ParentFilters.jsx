import React from "react";

export default function ParentFilters({
  search,
  setSearch,
  status,
  setStatus,
  type,
  setType,
}) {
  const inputStyle = {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "15px",
    width: "100%",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 6px 18px rgba(0,0,0,.08)",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          gap: "15px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 بحث..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          <option value="">كل الحالات</option>
          <option>جديد</option>
          <option>قيد المتابعة</option>
          <option>تم الرد</option>
          <option>مغلق</option>
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={inputStyle}
        >
          <option value="">كل الأنواع</option>
          <option>استفسار</option>
          <option>شكوى</option>
          <option>اقتراح</option>
          <option>طلب مقابلة</option>
          <option>ملاحظة</option>
        </select>
      </div>
    </div>
  );
}