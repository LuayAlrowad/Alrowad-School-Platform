import { useEffect, useRef, useState } from "react";
import studentRoyalBadge from "../assets/student-royal-badge.png";
import studentRoyalBadgeBack from "../assets/student-royal-badge-back.png";
import noorRoyalBadge from "../assets/noor-royal-badge-card-only.png";
import noorRoyalBadgeBack from "../assets/noor-royal-badge-back.png";

export default function Badges() {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [noorPhoto, setNoorPhoto] = useState(
    () => localStorage.getItem("noorBadgePhoto") || ""
  );

  const studentBadgeRef = useRef(null);
  const studentBackRef = useRef(null);
  const noorBadgeRef = useRef(null);
  const noorBadgeBackRef = useRef(null);

  useEffect(() => {
    setStudents(JSON.parse(localStorage.getItem("students")) || []);
  }, []);

  const student = students.find(
    (item) => String(item.id) === String(selectedId)
  );

  const handleNoorPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const photo = String(reader.result || "");
      setNoorPhoto(photo);
      localStorage.setItem("noorBadgePhoto", photo);
    };
    reader.readAsDataURL(file);
  };

  const printBadge = (badgeRef, title) => {
    const badgeElement = badgeRef.current;
    if (!badgeElement) return;

    const printWindow = window.open("", "_blank", "width=700,height=900");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html dir="rtl">
        <head>
          <meta charset="UTF-8" />
          <title>${title}</title>
          <style>
            @page { size: A4 portrait; margin: 10mm; }
            * { box-sizing: border-box; }
            body {
              margin: 0;
              padding: 20px;
              display: flex;
              justify-content: center;
              align-items: flex-start;
              background: white;
              font-family: Arial, Tahoma, sans-serif;
            }
            .print-badge {
              width: 54mm !important;
              max-width: 54mm !important;
              position: relative !important;
              margin: 0 !important;
            }
            .print-badge > img:first-child {
              width: 100% !important;
              height: auto !important;
              display: block !important;
              border-radius: 0 !important;
            }
          </style>
        </head>
        <body>
          <div class="print-badge">${badgeElement.outerHTML}</div>
          <script>
            window.onload = function () {
              setTimeout(function () { window.print(); }, 500);
            };
          <\/script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  const toggleStudent = (id) => {
    const value = String(id);
    setSelectedIds((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const selectAll = () => {
    setSelectedIds(students.map((item) => String(item.id)));
  };

  const clearAll = () => {
    setSelectedIds([]);
  };

  const getStudentBackHtml = () => `
    <div class="badge-back">
      <div class="back-frame"></div>
      <div class="back-crown">♛</div>
      <div class="back-logo">R</div>
      <div class="back-school">ثانوية الرواد الأهلية للبنات</div>
      <div class="back-line"></div>
      <div class="back-slogan">بالعلم نرتقي<br/>وبالأخلاق نتميّز</div>
      <div class="back-note">
        هذه البطاقة خاصة بالطالبة<br/>
        يرجى إعادتها إلى إدارة المدرسة عند العثور عليها
      </div>
      <div class="back-year">2026 - 2027</div>
    </div>
  `;

  const printBatch = () => {
    const chosenStudents = students.filter((item) =>
      selectedIds.includes(String(item.id))
    );

    if (!chosenStudents.length) {
      alert("اختاري طالبة واحدة على الأقل للطباعة الجماعية");
      return;
    }

    const printWindow = window.open("", "_blank", "width=1100,height=900");
    if (!printWindow) return;

    const frontBadges = chosenStudents
      .map(
        (item) => `
          <div class="badge-cell">
            <img src="${studentRoyalBadge}" alt="باج ${item.name || "الطالبة"}" />
          </div>
        `
      )
      .join("");

    const backBadges = chosenStudents
      .map(
        () => `
          <div class="badge-cell">
            <img src="${studentRoyalBadgeBack}" alt="ظهر باج الطالبة الملكي" />
          </div>
        `
      )
      .join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html dir="rtl">
        <head>
          <meta charset="UTF-8" />
          <title>الطباعة الجماعية لباجات الطالبات</title>
          <style>
            @page { size: A4 portrait; margin: 8mm; }
            * { box-sizing: border-box; }
            body {
              margin: 0;
              background: #fff;
              font-family: Arial, Tahoma, sans-serif;
            }
            .sheet {
              width: 100%;
              display: grid;
              grid-template-columns: repeat(3, 54mm);
              gap: 5mm;
              justify-content: center;
              align-content: start;
              page-break-after: always;
            }
            .sheet:last-child { page-break-after: auto; }
            .badge-cell {
              width: 54mm;
              break-inside: avoid;
              overflow: hidden;
            }
            .badge-cell > img {
              width: 54mm;
              height: auto;
              display: block;
            }
            .badge-back {
              width: 54mm;
              aspect-ratio: 430 / 680;
              position: relative;
              overflow: hidden;
              color: white;
              text-align: center;
              background:
                radial-gradient(circle at 50% 28%, rgba(236,72,153,.42), transparent 30%),
                radial-gradient(circle at 15% 85%, rgba(212,175,55,.22), transparent 24%),
                linear-gradient(160deg, #2e1065 0%, #581c87 46%, #831843 100%);
              border-radius: 0;
              padding: 7mm 4mm 5mm;
            }
            .back-frame {
              position: absolute;
              inset: 2.2mm;
              border: .7mm solid #d4af37;
              box-shadow: inset 0 0 0 .35mm rgba(255,255,255,.35);
              pointer-events: none;
            }
            .back-crown {
              color: #f4d06f;
              font-size: 11mm;
              line-height: 1;
              margin-top: 2mm;
              text-shadow: 0 1px 5px rgba(0,0,0,.35);
            }
            .back-logo {
              width: 18mm;
              height: 18mm;
              margin: 2mm auto;
              border: .7mm solid #d4af37;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: Georgia, serif;
              font-size: 10mm;
              font-weight: bold;
              color: #f4d06f;
              background: rgba(255,255,255,.08);
              box-shadow: 0 0 0 1mm rgba(212,175,55,.14);
            }
            .back-school {
              font-size: 4.2mm;
              font-weight: 800;
              color: #fff7d6;
              line-height: 1.5;
            }
            .back-line {
              width: 30mm;
              height: .45mm;
              margin: 3mm auto;
              background: linear-gradient(90deg, transparent, #d4af37, transparent);
            }
            .back-slogan {
              font-size: 4.8mm;
              font-weight: 800;
              line-height: 1.7;
              color: #fce7f3;
            }
            .back-note {
              position: absolute;
              left: 5mm;
              right: 5mm;
              bottom: 12mm;
              padding: 2.4mm;
              border: .35mm solid rgba(244,208,111,.72);
              background: rgba(30,10,70,.38);
              font-size: 2.8mm;
              line-height: 1.6;
              color: #fff;
            }
            .back-year {
              position: absolute;
              bottom: 5.5mm;
              left: 0;
              right: 0;
              color: #f4d06f;
              font-weight: bold;
              font-size: 3mm;
              letter-spacing: .3mm;
            }
            @media print {
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          <section class="sheet">${frontBadges}</section>
          <section class="sheet">${backBadges}</section>
          <script>
            window.onload = function () {
              setTimeout(function () { window.print(); }, 700);
            };
          <\/script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  const badgeStyle = {
    width: "100%",
    maxWidth: "430px",
    height: "auto",
    display: "block",
    margin: "24px auto 0",
    borderRadius: "18px",
  };

  const buttonStyle = {
    display: "block",
    margin: "18px auto 0",
    padding: "12px 30px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg,#4c1d95,#7e22ce)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const StudentBack = ({ innerRef }) => (
    <div
      ref={innerRef}
      className="badge-back"
      style={{
        ...badgeStyle,
        aspectRatio: "430 / 680",
        position: "relative",
        overflow: "hidden",
        color: "#fff",
        textAlign: "center",
        background:
          "radial-gradient(circle at 50% 28%, rgba(236,72,153,.42), transparent 30%), radial-gradient(circle at 15% 85%, rgba(212,175,55,.22), transparent 24%), linear-gradient(160deg, #2e1065 0%, #581c87 46%, #831843 100%)",
        padding: "56px 32px 40px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "18px",
          border: "5px solid #d4af37",
          boxShadow: "inset 0 0 0 2px rgba(255,255,255,.35)",
        }}
      />
      <div style={{ color: "#f4d06f", fontSize: "78px", lineHeight: 1 }}>♛</div>
      <div
        style={{
          width: "140px",
          height: "140px",
          margin: "14px auto",
          border: "5px solid #d4af37",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Georgia, serif",
          fontSize: "82px",
          fontWeight: "bold",
          color: "#f4d06f",
          background: "rgba(255,255,255,.08)",
          boxShadow: "0 0 0 8px rgba(212,175,55,.14)",
        }}
      >
        R
      </div>
      <div style={{ fontSize: "27px", fontWeight: 800, color: "#fff7d6" }}>
        ثانوية الرواد الأهلية للبنات
      </div>
      <div
        style={{
          width: "240px",
          height: "3px",
          margin: "22px auto",
          background: "linear-gradient(90deg,transparent,#d4af37,transparent)",
        }}
      />
      <div style={{ fontSize: "32px", fontWeight: 800, lineHeight: 1.7, color: "#fce7f3" }}>
        بالعلم نرتقي
        <br />
        وبالأخلاق نتميّز
      </div>
      <div
        style={{
          position: "absolute",
          left: "40px",
          right: "40px",
          bottom: "78px",
          padding: "16px",
          border: "2px solid rgba(244,208,111,.72)",
          background: "rgba(30,10,70,.38)",
          fontSize: "18px",
          lineHeight: 1.6,
        }}
      >
        هذه البطاقة خاصة بالطالبة
        <br />
        يرجى إعادتها إلى إدارة المدرسة عند العثور عليها
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "36px",
          left: 0,
          right: 0,
          color: "#f4d06f",
          fontWeight: "bold",
          fontSize: "20px",
        }}
      >
        2026 - 2027
      </div>
    </div>
  );

  return (
    <div style={{ padding: "28px", direction: "rtl" }}>
      <h1 style={{ marginTop: 0, color: "#1e3a8a" }}>🪪 إدارة الباجات</h1>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 14px rgba(0,0,0,.08)",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ marginTop: 0 }}>باج الطالبة</h2>

        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            border: "1px solid #cbd5e1",
            borderRadius: "10px",
            fontSize: "16px",
          }}
        >
          <option value="">اختيار الطالبة</option>
          {students.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        {student && (
          <>
            <h3 style={{ textAlign: "center", color: "#4c1d95", marginTop: "24px" }}>
              وجه الباج
            </h3>
            <img
              ref={studentBadgeRef}
              src={studentRoyalBadge}
              alt="باج الطالبة الملكي"
              style={badgeStyle}
            />
            <button
              type="button"
              onClick={() => printBadge(studentBadgeRef, `باج ${student.name}`)}
              style={buttonStyle}
            >
              🖨️ طباعة وجه باج الطالبة
            </button>

            <h3 style={{ textAlign: "center", color: "#4c1d95", marginTop: "34px" }}>
              ظهر الباج الملكي
            </h3>
            <img
              ref={studentBackRef}
              src={studentRoyalBadgeBack}
              alt="ظهر باج الطالبة الملكي"
              style={badgeStyle}
            />
            <button
              type="button"
              onClick={() => printBadge(studentBackRef, `ظهر باج ${student.name}`)}
              style={buttonStyle}
            >
              🖨️ طباعة ظهر باج الطالبة
            </button>
          </>
        )}
      </div>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 14px rgba(0,0,0,.08)",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ marginTop: 0, color: "#4c1d95" }}>🖨️ الطباعة الجماعية للباجات</h2>
        <p style={{ color: "#475569", lineHeight: 1.7 }}>
          اختاري الطالبات، ثم اطبعي مجموعة باجات مرتبة تلقائيًا على ورق A4.
          الصفحة الأولى للوجوه والصفحة الثانية للظهور بنفس الترتيب.
        </p>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "14px" }}>
          <button type="button" onClick={selectAll} style={{ ...buttonStyle, margin: 0 }}>
            تحديد الكل
          </button>
          <button
            type="button"
            onClick={clearAll}
            style={{ ...buttonStyle, margin: 0, background: "#64748b" }}
          >
            إلغاء التحديد
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "10px",
            maxHeight: "320px",
            overflowY: "auto",
            padding: "12px",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
          }}
        >
          {students.map((item) => {
            const checked = selectedIds.includes(String(item.id));
            return (
              <label
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px",
                  borderRadius: "10px",
                  background: checked ? "#f3e8ff" : "#f8fafc",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleStudent(item.id)}
                />
                <span style={{ fontWeight: 700 }}>{item.name}</span>
              </label>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: "14px", fontWeight: "bold", color: "#4c1d95" }}>
          عدد الباجات المحددة: {selectedIds.length}
        </div>

        <button type="button" onClick={printBatch} style={buttonStyle}>
          🖨️ طباعة الباجات المحددة على A4
        </button>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 14px rgba(0,0,0,.08)",
        }}
      >
        <h2 style={{ marginTop: 0, color: "#4c1d95", textAlign: "center" }}>
          👑 باج المديرة المالية الملكي
        </h2>

        <label
          style={{
            display: "block",
            margin: "14px auto 0",
            maxWidth: "430px",
            padding: "12px",
            border: "2px dashed #7e22ce",
            borderRadius: "12px",
            textAlign: "center",
            fontWeight: "bold",
            color: "#4c1d95",
            cursor: "pointer",
          }}
        >
          📷 اختيار صورة المديرة المالية
          <input
            type="file"
            accept="image/*"
            onChange={handleNoorPhoto}
            style={{ display: "none" }}
          />
        </label>

        <div
          ref={noorBadgeRef}
          style={{ ...badgeStyle, position: "relative", overflow: "hidden" }}
        >
          <img
            src={noorRoyalBadge}
            alt="باج المديرة المالية نور ليث الياسري"
            style={{ width: "100%", height: "auto", display: "block" }}
          />

          {noorPhoto && (
            <img
              src={noorPhoto}
              alt="صورة المديرة المالية نور ليث الياسري"
              style={{
                position: "absolute",
                top: "24.5%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "31%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                objectPosition: "center 22%",
                borderRadius: "50%",
                border: "4px solid #d4af37",
                boxSizing: "border-box",
              }}
            />
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            printBadge(noorBadgeRef, "باج المديرة المالية نور ليث الياسري")
          }
          style={buttonStyle}
        >
          🖨️ طباعة باج المديرة المالية
        </button>

        <h3 style={{ textAlign: "center", color: "#4c1d95", marginTop: "34px" }}>
          ظهر باج المديرة المالية الملكي
        </h3>

        <img
          ref={noorBadgeBackRef}
          src={noorRoyalBadgeBack}
          alt="ظهر باج المديرة المالية الملكي"
          style={badgeStyle}
        />

        <button
          type="button"
          onClick={() =>
            printBadge(
              noorBadgeBackRef,
              "ظهر باج المديرة المالية نور ليث الياسري"
            )
          }
          style={buttonStyle}
        >
          🖨️ طباعة ظهر باج المديرة المالية
        </button>
      </div>
    </div>
  );
}
