export default function StudentInfoCard({ student }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "25px",
        background: "#ffffff",
        border: "2px solid #d4af37",
        borderRadius: "18px",
        padding: "20px",
        marginBottom: "25px",
      }}
    >
      {/* صورة الطالبة */}

      <div
        style={{
          width: "180px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "inline-block",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-18px",
              width: "100%",
              textAlign: "center",
              fontSize: "26px",
            }}
          >
            👑
          </div>

          <img
            src={
              student?.image ||
              "https://via.placeholder.com/150x180?text=Student"
            }
            alt="student"
            style={{
              width: "150px",
              height: "180px",
              objectFit: "cover",
              borderRadius: "18px",
              border: "3px solid #d4af37",
            }}
          />
        </div>

        <h2
          style={{
            color: "#c2185b",
            marginTop: "15px",
          }}
        >
          {student?.name || "-"}
        </h2>
      </div>

      {/* معلومات الطالبة */}

      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "15px",
        }}
      >
        <Info title="الرقم الامتحاني" value={student?.examNo} />
        <Info title="المرحلة" value={student?.grade} />
        <Info title="الشعبة" value={student?.section} />
        <Info title="ولي الأمر" value={student?.parent} />
        <Info title="رقم الهاتف" value={student?.phone} />
        <Info title="العام الدراسي" value="2026 - 2027" />
      </div>
    </div>
  );
}

function Info({ title, value }) {
  return (
    <div
      style={{
        background: "#fff7fb",
        padding: "15px",
        borderRadius: "12px",
        border: "1px solid #f5d3df",
      }}
    >
      <strong
        style={{
          color: "#880e4f",
        }}
      >
        {title}
      </strong>

      <div
        style={{
          marginTop: "8px",
          fontSize: "18px",
        }}
      >
        {value || "-"}
      </div>
    </div>
  );
}