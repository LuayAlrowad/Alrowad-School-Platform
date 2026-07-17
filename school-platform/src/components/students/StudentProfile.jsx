import { useState } from "react";
import studentAvatar from "../../assets/8.png";
import StudentCard from "./StudentCard";

export default function StudentProfile({ student, onClose }) {
  const [tab, setTab] = useState("info");

  if (!student) return null;

  return (
    <div
      style={{
        marginTop: "30px",
        background: "#fff",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 5px 15px rgba(0,0,0,.1)",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#E91E63,#9C27B0)",
          borderRadius: "20px",
          padding: "25px",
          color: "#fff",
          marginBottom: "25px",
          boxShadow: "0 8px 20px rgba(233,30,99,.25)",
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: "8px",
            letterSpacing: "1px",
          }}
        >
          💖 11 : 11 💖
        </div>

        <div
          style={{
            textAlign: "center",
            fontSize: "24px",
            fontWeight: "bold",
            letterSpacing: "2px",
            color: "#ffffff",
            textShadow: "0 2px 8px rgba(0,0,0,.25)",
            marginBottom: "20px",
          }}
        >
          خالد في قلب الرواد
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "34px",
                fontWeight: "800",
                letterSpacing: "1px",
                color: "#fff",
                textShadow: "0 2px 10px rgba(0,0,0,.25)",
              }}
            >
              👩‍🎓 ملف الطالبة
            </h2>

            <div style={{ marginTop: "8px", opacity: 0.95 }}>
              ثانوية الرواد الأهلية للبنات
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              background: "#fff",
              color: "#E91E63",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            ✖ إغلاق
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "25px",
          flexWrap: "wrap",
        }}
      >
        {[
          { id: "info", label: "📋 المعلومات" },
          { id: "card", label: "🪪 البطاقة" },
        ].map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setTab(item.id)}
            style={{
              background:
                tab === item.id
                  ? "linear-gradient(135deg,#E91E63,#9C27B0)"
                  : "#f5f5f5",
              color: tab === item.id ? "#fff" : "#555",
              border: "none",
              borderRadius: "12px",
              padding: "10px 18px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "0.3s",
              boxShadow:
                tab === item.id
                  ? "0 6px 15px rgba(233,30,99,.25)"
                  : "0 2px 8px rgba(0,0,0,.08)",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "info" && (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "25px",
            }}
          >
            <img
              src={student.image || studentAvatar}
              alt="صورة الطالبة"
              style={{
                width: "170px",
                height: "170px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "6px solid #E91E63",
                boxShadow: "0 12px 30px rgba(233,30,99,.35)",
                padding: "4px",
                background: "#fff",
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "18px",
            }}
          >
            <Info title="اسم الطالبة" value={student.name} />
            <Info title="الرقم المدرسي" value={student.studentNo} />
            <Info title="الرقم الامتحاني" value={student.examNo} />
            <Info title="المرحلة" value={student.grade} />
            <Info title="الشعبة" value={student.section} />
            <Info title="ولي الأمر" value={student.parent} />
            <Info title="الهاتف" value={student.phone} />
            <Info title="حالة الأقساط" value={student.status} />
            <Info title="السنة الدراسية" value={student.year} />
          </div>
        </>
      )}

      {tab === "card" && <StudentCard student={student} />}
    </div>
  );
}

function Info({ title, value }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "18px",
        border: "1px solid #f1f1f1",
        boxShadow: "0 8px 20px rgba(0,0,0,.08)",
      }}
    >
      <div style={{ color: "#777", fontSize: "14px" }}>{title}</div>

      <div
        style={{
          marginTop: "8px",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        {value || "-"}
      </div>
    </div>
  );
}
