export default function StudentHeader() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#d81b60,#8e24aa)",
        borderRadius: "20px",
        padding: "30px",
        color: "#fff",
        marginBottom: "25px",
        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "34px",
              fontWeight: "bold",
            }}
          >
            👑 إدارة الطالبات
          </h1>

          <p
            style={{
              marginTop: "10px",
              fontSize: "18px",
              opacity: 0.95,
            }}
          >
            ثانوية الرواد الأهلية للبنات
          </p>

          <p
            style={{
              marginTop: "10px",
              color: "#FFE082",
              fontWeight: "bold",
            }}
          >
            بالعلم نرتقي... وبالأخلاق نبني المستقبل.
          </p>
        </div>

        <div
          style={{
            fontSize: "70px",
          }}
        >
          👩‍🎓
        </div>
      </div>
    </div>
  );
}