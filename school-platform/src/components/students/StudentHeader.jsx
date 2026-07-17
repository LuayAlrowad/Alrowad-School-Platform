import { useEffect, useState } from "react";

export default function StudentHeader() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#d81b60,#8e24aa)",
        borderRadius: isMobile ? "16px" : "20px",
        padding: isMobile ? "18px" : "30px",
        color: "#fff",
        marginBottom: isMobile ? "15px" : "25px",
        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: isMobile ? "8px" : undefined,
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: isMobile ? "24px" : "34px",
              fontWeight: "bold",
            }}
          >
            👑 إدارة الطالبات
          </h1>

          <p
            style={{
              marginTop: isMobile ? "6px" : "10px",
              fontSize: isMobile ? "14px" : "18px",
              opacity: 0.95,
            }}
          >
            ثانوية الرواد الأهلية للبنات
          </p>

          <p
            style={{
              marginTop: isMobile ? "6px" : "10px",
              fontSize: isMobile ? "12px" : undefined,
              color: "#FFE082",
              fontWeight: "bold",
            }}
          >
            بالعلم نرتقي... وبالأخلاق نبني المستقبل.
          </p>
        </div>

        <div
          style={{
            fontSize: isMobile ? "44px" : "70px",
          }}
        >
          👩‍🎓
        </div>
      </div>
    </div>
  );
}