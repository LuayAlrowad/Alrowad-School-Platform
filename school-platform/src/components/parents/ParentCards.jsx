import React from "react";

const statusColors = {
  "جديد": "#ef4444",
  "قيد المتابعة": "#f59e0b",
  "تم الرد": "#10b981",
  "مغلق": "#6b7280",
};

const priorityColors = {
  "عادي": "#3b82f6",
  "مهم": "#f59e0b",
  "عاجل": "#ef4444",
};

export default function ParentCards({
  requests = [],
  onDelete,
  onStatusChange,
  onSelect,
  onEdit,
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(380px,1fr))",
        gap: "20px",
      }}
    >
      {requests.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#fff",
            borderRadius: "18px",
            padding: "22px",
            boxShadow: "0 8px 22px rgba(0,0,0,.08)",
            borderTop: "5px solid #7c3aed",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "15px",
            }}
          >
            <div>
              <h3
                style={{
                  margin: 0,
                  color: "#4c1d95",
                }}
              >
                👨 {item.parentName}
              </h3>

              <div
                style={{
                  color: "#64748b",
                  marginTop: 6,
                }}
              >
                👧 {item.studentName}
              </div>
            </div>

            <span
              style={{
                background:
                  statusColors[item.status] || "#64748b",
                color: "#fff",
                padding: "8px 14px",
                borderRadius: "30px",
                fontSize: "13px",
                fontWeight: "bold",
              }}
            >
              {item.status}
            </span>
          </div>

          <hr />

          <p>🏫 <b>الصف:</b> {item.grade || "-"}</p>

          <p>📱 <b>الهاتف:</b> {item.phone || "-"}</p>

          <p>📂 <b>النوع:</b> {item.type}</p>

          <p>🏢 <b>القسم:</b> {item.department || "-"}</p>

          <p>👤 <b>الموظف:</b> {item.follower || "-"}</p>

          <p>
            ⚡ <b>الأولوية:</b>

            <span
              style={{
                background:
                  priorityColors[item.priority] ||
                  "#3b82f6",

                color: "#fff",

                padding: "5px 12px",

                borderRadius: 20,

                marginRight: 10,

                fontSize: 13,
              }}
            >
              {item.priority || "عادي"}
            </span>
          </p>

          <div
            style={{
              background: "#f8fafc",
              padding: "14px",
              borderRadius: 12,
              marginTop: 10,
            }}
          >
            📝 {item.details}
          </div>

          {item.schoolReply && (
            <div
              style={{
                marginTop: 12,
                background: "#ecfeff",
                padding: "14px",
                borderRadius: 12,
              }}
            >
              💬 {item.schoolReply}
            </div>
          )}

          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 20,
            }}
          >
            <select
              value={item.status}
              onChange={(e) =>
                onStatusChange(
                  item.id,
                  e.target.value
                )
              }
              style={{
                flex: 1,
                padding: 10,
                borderRadius: 10,
              }}
            >
              <option>جديد</option>
              <option>قيد المتابعة</option>
              <option>تم الرد</option>
              <option>مغلق</option>
            </select>

            <button
              onClick={() => onDelete(item.id)}
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                padding: "10px 16px",
                borderRadius: 10,
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              🗑 حذف
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}