import { useState, useEffect } from "react";

export default function Sidebar({ setPage }) {
  const [logo, setLogo] = useState("");
  const [schoolName, setSchoolName] = useState("منصة الرواد");

  useEffect(() => {
    const savedLogo = localStorage.getItem("schoolLogo");
    if (savedLogo) {
      setLogo(savedLogo);
    }

    const savedSettings = localStorage.getItem("settings");
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);

      if (settings.schoolName) {
        setSchoolName(settings.schoolName);
      }
    }
  }, []);

  return (
    <div
      style={{
        width: "250px",
        background: "#1e40af",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        {logo ? (
          <img
            src={logo}
            alt="شعار المدرسة"
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "12px",
              objectFit: "cover",
              marginBottom: "10px",
            }}
          />
        ) : (
          <div style={{ fontSize: "45px" }}>🏫</div>
        )}

        <h2
          style={{
            fontSize: "22px",
            margin: 0,
          }}
        >
          {schoolName}
        </h2>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("dashboard")}
        >
          🏠 الرئيسية
        </li>

        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("students")}
        >
          👩‍🎓 الطالبات
        </li>

        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("fees")}
        >
          💰 الأقساط
        </li>

        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("attendance")}
        >
          📅 الحضور
        </li>

        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("grades")}
        >
          📚 الدرجات
        </li>

        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("teachers")}
        >
          👩‍🏫 المدرسات
        </li>

        <li
          style={{ cursor: "pointer", marginBottom: "10px" }}
          onClick={() => setPage("settings")}
        >
          ⚙️ الإعدادات
        </li>
        <li
  style={{ cursor: "pointer", marginBottom: "10px" }}
  onClick={() => setPage("reports")}
>
  📄 التقارير
</li>
      </ul>
    </div>
  );
}