import { useRef } from "react";
import QRCode from "react-qr-code";
import { useReactToPrint } from "react-to-print";
import logo from "../../assets/logo.png.png";
import studentAvatar from "../../assets/8.png";
export default function StudentCard({ student }) {
   const cardRef = useRef(null);

const handlePrint = useReactToPrint({
  contentRef: cardRef,
  documentTitle: `Student-${student.studentNo}`,
});
  if (!student) return null;

   return (
  <>
    <div style={{ textAlign: "center", margin: "15px 0" }}>
      <button
        onClick={handlePrint}
        style={{
          background: "#E91E63",
          color: "#fff",
          border: "none",
          padding: "12px 26px",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "16px",
          boxShadow: "0 6px 16px rgba(233,30,99,.25)",
        }}
      >
        🖨️ طباعة البطاقة
      </button>
    </div>

    <style>{`
      @media print {
html,
body {
  margin: 0 !important;
  padding: 0 !important;
  height: auto !important;
  overflow: hidden !important;
}

.student-card {
  page-break-after: avoid !important;
  page-break-before: avoid !important;
  page-break-inside: avoid !important;
}
        @page{
          size:A4 portrait;
          margin:8mm;
        }

        body{
          margin:0;
        }

        .student-card{
          width:360px !important;
          max-width:360px !important;
         transform: scale(.80);
          transform-origin:top center;
          break-inside:avoid;
          page-break-inside:avoid;
          box-shadow:none !important;
        }

        button{
          display:none !important;
        }
     
    `}</style>      
   
  <div
  ref={cardRef}
  className="student-card"
       
      style={{
       maxWidth: "460px",
       margin: "10px auto",
        background: "#ffffff",
        borderRadius: "28px",
        overflow: "hidden",
        boxShadow: "0 18px 40px rgba(0,0,0,.18)",
        border: "4px solid #E91E63",
        position: "relative",
      }}
    >
    {/* Header */}

<div
  style={{
    textAlign: "center",
    marginTop: "15px",
  }}
>
  <img
    src={logo}
    alt="logo"
    style={{
      width: "90px",
      height: "90px",
      objectFit: "contain",
      marginBottom: "8px",
    }}
  />

  <h2
    style={{
      margin: 0,
      color: "#E91E63",
      fontWeight: "bold",
    }}
  >
    ثانوية الرواد الأهلية للبنات
  </h2>
</div>

<div
  style={{
    height: "4px",
    background: "linear-gradient(90deg,#FFD700,#FFF3B0,#FFD700)",
  }}
></div>
            {/* Photo */}
      <div
        style={{
          textAlign: "center",
        marginTop: "-45px",
        zIndex: 2,
        }}
      >
        <img
         src={student.image || studentAvatar}
          alt=""
          style={{
 width: "120px",
height: "120px",
  borderRadius: "50%",
  objectFit: "cover",
  border: "8px solid #ffffff",
  background: "#ffffff",
  padding: "5px",
  boxShadow: "0 15px 35px rgba(233,30,99,.40)",
  transition: "0.3s",
}}
        />
        <div
  style={{
    position: "absolute",
    top: "20px",
    left: "20px",
    background: "#FFD700",
    color: "#000",
    padding: "6px 12px",
    borderRadius: "20px",
    fontWeight: "bold",
    fontSize: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,.2)",
  }}
>
  Official ID
</div>
      </div>

      {/* Data */}
      <div
        style={{
         padding: "12px",
display: "grid",
gap: "2px",
        }}
      >
<div
  style={{
    background: "#FFF5F9",
    padding: "12px 16px",
    borderRadius: "12px",
    borderRight: "5px solid #E91E63",
  }}
>
  <strong style={{ color: "#E91E63" }}>
    👩 الاسم:
  </strong>
  <br />
  {student.name}
</div>
<div
  style={{
    background: "#F8F9FF",
    padding: "12px 16px",
    borderRadius: "12px",
    borderRight: "5px solid #3F51B5",
  }}
>
  <strong style={{ color: "#3F51B5" }}>
    🆔 الرقم المدرسي:
  </strong>
  <br />
  {student.studentNo}
</div>
  <div
  style={{
    background: "#FFF8F2",
    padding: "12px 16px",
    borderRadius: "12px",
    borderRight: "5px solid #FF9800",
  }}
>
  <strong style={{ color: "#FF9800" }}>
    📝 الرقم الامتحاني:
  </strong>
  <br />
  {student.examNo}
</div>
 <div
  style={{
    background: "#F3FFF7",
    padding: "12px 16px",
    borderRadius: "12px",
    borderRight: "5px solid #4CAF50",
  }}
>
  <strong style={{ color: "#4CAF50" }}>
    🎓 المرحلة:
  </strong>
  <br />
  {student.grade}
</div>
   <div
  style={{
    background: "#F9F5FF",
    padding: "12px 16px",
    borderRadius: "12px",
    borderRight: "5px solid #9C27B0",
  }}
>
  <strong style={{ color: "#9C27B0" }}>
    🏫 الشعبة:
  </strong>
  <br />
  {student.section}
</div>
<div
  style={{
    background: "#FFF5F7",
    padding: "12px 16px",
    borderRadius: "12px",
    borderRight: "5px solid #E91E63",
  }}
>
  <strong style={{ color: "#E91E63" }}>
    👨‍👩‍👧 ولي الأمر:
  </strong>
  <br />
  {student.parent}
</div>
<div
  style={{
    background: "#F2FCFF",
    padding: "12px 16px",
    borderRadius: "12px",
    borderRight: "5px solid #00ACC1",
  }}
>
  <strong style={{ color: "#00ACC1" }}>
    📞 الهاتف:
  </strong>
  <br />
  {student.phone}
</div>
{/* Footer */}

<div
  style={{
    background: "#fafafa",
    borderTop: "2px solid #f2f2f2",
    padding: "18px",
    textAlign: "center",
    borderRadius: "16px",
    marginTop: "10px",
  }}
>
    <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginBottom: "15px",
  }}
>
  <QRCode
    value={String(student.studentNo || student.id || "")}
    size={55}
  />
</div>
  <div
    style={{
      fontSize: "14px",
      color: "#666",
    }}
  >
    رقم البطاقة
  </div>

  <div
    style={{
      fontSize: "24px",
      fontWeight: "bold",
      color: "#E91E63",
      letterSpacing: "2px",
      marginTop: "8px",
    }}
  >
   ID-{String(student.studentNo || "0000").padStart(4, "0")}
  </div>

  <div
    style={{
      marginTop: "10px",
      color: "#777",
      fontSize: "13px",
    }}
  >
    السنة الدراسية 2026 - 2027
  <div
  style={{
    marginTop: "6px",
    fontSize: "12px",
    color: "#999",
  }}
>
  تاريخ الإصدار: {new Date().toLocaleDateString("ar-IQ")}
</div>
  </div>

  <div
    style={{
      marginTop: "12px",
      fontWeight: "bold",
      color: "#9C27B0",
    }}
  >
    إدارة ثانوية الرواد الأهلية للبنات
  </div>
</div>

      </div>
</div>
    </>
  );
}