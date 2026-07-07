import { useState, useEffect } from "react";

export default function Navbar() {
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
        height: "65px",
        background: "#ffffff",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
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
            }}
          />
        ) : (
          <span style={{ fontSize: "30px" }}>🏫</span>
        )}

        <h2
          style={{
            color: "#1e40af",
            margin: 0,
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
        }}
      >
        <span>🔔</span>
        <span>👤 الإدارة</span>
      </div>
    </div>
  );
}