export default function StudentCardFront({ student }) {
  if (!student) return null;

  return (
    <div
      style={{
        width: "420px",
        margin: "20px auto",
        background: "#fff",
        borderRadius: "24px",
        overflow: "hidden",
        border: "4px solid #E91E63",
        boxShadow: "0 15px 35px rgba(0,0,0,.18)",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg,#E91E63,#9C27B0)",
          color: "#fff",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h2 style={{ margin: 0 }}>
          ثانوية الرواد الأهلية للبنات
        </h2>

        <p style={{ marginTop: "8px" }}>
          البطاقة المدرسية
        </p>
        <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginTop: "20px",
    marginBottom: "20px",
  }}
>
  <img
    src={
      student.image ||
      "https://via.placeholder.com/140x140.png?text=Student"
    }
    alt=""
    style={{
      width: "140px",
      height: "140px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "6px solid white",
      boxShadow: "0 10px 25px rgba(0,0,0,.25)",
    }}
  />
</div>
<div
  style={{
    textAlign: "center",
    marginBottom: "20px",
  }}
>
  <h3
    style={{
      margin: 0,
      color: "#E91E63",
      fontSize: "24px",
      fontWeight: "bold",
    }}
  >
    {student.name}
  </h3>
</div>
<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    padding: "0 20px 20px",
  }}
>
  <div
    style={{
      background: "#FFF5F9",
      padding: "12px",
      borderRadius: "12px",
      textAlign: "center",
    }}
  >
    <strong>المرحلة</strong>
    <br />
    {student.grade}
  </div>

  <div
    style={{
      background: "#F9F5FF",
      padding: "12px",
      borderRadius: "12px",
      textAlign: "center",
    }}
  >
    <strong>الشعبة</strong>
    <br />
    {student.section}
  </div>
</div>
      </div>
    </div>
  );
}