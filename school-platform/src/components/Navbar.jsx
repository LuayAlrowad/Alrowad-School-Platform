import { useEffect, useState } from "react";

export default function Navbar() {
  const [logo, setLogo] = useState("");
  const [schoolName, setSchoolName] = useState("منصة الرواد");

  useEffect(() => {
    const loadSettings = () => {
      const savedLogo = localStorage.getItem("schoolLogo");
      const savedSettings = localStorage.getItem("settings");

      setLogo(savedLogo || "");

      if (savedSettings) {
        try {
          const settings = JSON.parse(savedSettings);
          setSchoolName(settings.schoolName || "منصة الرواد");
        } catch {
          setSchoolName("منصة الرواد");
        }
      } else {
        setSchoolName("منصة الرواد");
      }
    };

    loadSettings();
    window.addEventListener("focus", loadSettings);

    return () => {
      window.removeEventListener("focus", loadSettings);
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "65px",
        background: "#ffffff",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        gap: "15px",
        boxShadow: "0 2px 8px rgba(0,0,0,.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          minWidth: 0,
        }}
      >
        {logo ? (
          <img
            src={logo}
            alt="شعار المدرسة"
            style={{
              width: "45px",
              height: "45px",
              borderRadius: "8px",
              objectFit: "cover",
              flexShrink: 0,
            }}
          />
        ) : (
          <span style={{ fontSize: "30px" }}>🏫</span>
        )}

        <h2
          style={{
            color: "#1e40af",
            margin: 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {schoolName}
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
          alignItems: "center",
          whiteSpace: "nowrap",
        }}
      >
        <span title="الإشعارات">🔔</span>
        <span>👤 الإدارة</span>
      </div>
    </div>
  );
}
