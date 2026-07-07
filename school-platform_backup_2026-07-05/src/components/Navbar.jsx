import { useState, useEffect } from "react";

export default function Navbar() {
  const [logo, setLogo] = useState("");

  useEffect(() => {
    const savedLogo = localStorage.getItem("schoolLogo");

    if (savedLogo) {
      setLogo(savedLogo);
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
        {logo && (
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
        )}

        <h2 style={{ color: "#1e40af", margin: 0 }}>
          منصة الرواد
        </h2>
      </div>

      <div style={{ display: "flex", gap: "15px" }}>
        <span>🔔</span>
        <span>👤 الإدارة</span>
      </div>
    </div>
  );
}