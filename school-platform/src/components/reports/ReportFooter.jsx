export default function ReportFooter() {
  return (
    <div
      style={{
        marginTop: "40px",
        borderTop: "3px solid #d4af37",
        paddingTop: "30px",
      }}
    >
      {/* التواقيع والختم */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
          textAlign: "center",
          gap: "20px",
        }}
      >
        {/* المديرة الإدارية */}

        <div>
          <h3 style={{ color: "#c2185b" }}>
            ✍️ المديرة الإدارية
          </h3>

          <div
            style={{
              height: "70px",
              borderBottom: "2px dashed #999",
              marginBottom: "10px",
            }}
          ></div>

          <strong>
            انتصار علي صاحي
          </strong>
        </div>

        {/* ختم المدرسة */}

        <div>

          <div
            style={{
              width: "160px",
              height: "160px",
              margin: "auto",
              border: "4px dashed #d4af37",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#c2185b",
              fontWeight: "bold",
            }}
          >
            🏫

            <br />

            ختم المدرسة
          </div>

        </div>

        {/* المديرة المالية */}

        <div>
          <h3 style={{ color: "#c2185b" }}>
            ✍️ المديرة المالية
          </h3>

          <div
            style={{
              height: "70px",
              borderBottom: "2px dashed #999",
              marginBottom: "10px",
            }}
          ></div>

          <strong>
            نور ليث جعفر
          </strong>
        </div>

      </div>

      {/* أسفل التقرير */}

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #ddd",
          paddingTop: "20px",
        }}
      >
        <div>

          <strong>
            رقم التقرير
          </strong>

          <br />

          RW-2026-000001

        </div>

        <div
          style={{
            width: "90px",
            height: "90px",
            border: "2px solid #999",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          QR Code
        </div>

        <div>

          <strong>
            تاريخ الإصدار
          </strong>

          <br />

          05 / 07 / 2026

        </div>

      </div>

      <p
        style={{
          marginTop: "25px",
          textAlign: "center",
          color: "#777",
          fontSize: "14px",
        }}
      >
        صادر إلكترونيًا من منصة الرواد لإدارة المدارس
      </p>

    </div>
  );
}