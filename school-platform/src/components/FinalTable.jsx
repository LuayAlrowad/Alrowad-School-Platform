import { calcFinal, getStatus } from "./grades/gradeCalculations";

export default function FinalTable({
  subjects = [],
  halfYearRows = [],
  finalData = {},
  onFinalExamChange,
}) {
  const th = {
    padding: "12px",
    background: "#E91E63",
    color: "#fff",
    border: "1px solid #ddd",
    fontSize: "15px",
    whiteSpace: "nowrap",
  };

  const td = {
    padding: "10px",
    border: "1px solid #ddd",
    textAlign: "center",
    fontSize: "14px",
    whiteSpace: "nowrap",
  };

  const inputStyle = {
    width: "70px",
    padding: "6px",
    textAlign: "center",
    border: "1px solid #CBD5E1",
    borderRadius: "6px",
  };

  const cleanGrade = (value) =>
    value === "" ? "" : Math.max(0, Math.min(100, Number(value)));

  const getRowData = (subject) => {
    const row =
      halfYearRows.find((item) => item.subject === subject) || {};
    const finalExam = finalData[subject]?.finalExam ?? "";
    const finalGrade =
      row.yearly === undefined || row.yearly === "" || finalExam === ""
        ? ""
        : calcFinal(row.yearly, finalExam);
    const status = finalGrade === "" ? "" : getStatus(finalGrade);

    return { row, finalExam, finalGrade, status };
  };

  const show = (value) =>
    value === "" || value === undefined ? "-" : value;

  const mobileBox = (label, value, background = "#F8FAFC", color = "#334155") => (
    <div
      style={{
        background,
        borderRadius: "8px",
        padding: "7px 4px",
        textAlign: "center",
        minWidth: 0,
      }}
    >
      <div
        style={{
          fontSize: "9px",
          color: "#64748B",
          marginBottom: "4px",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: "13px", fontWeight: "bold", color }}>
        {show(value)}
      </div>
    </div>
  );

  return (
    <div
      style={{
        marginTop: 20,
        background: "#fff",
        padding: "clamp(8px, 3vw, 20px)",
        borderRadius: 15,
        boxShadow: "0 6px 18px rgba(0,0,0,.08)",
      }}
    >
      <h2
        style={{
          color: "#E91E63",
          marginBottom: 20,
          textAlign: "center",
          fontSize: "clamp(18px, 5vw, 24px)",
        }}
      >
        📗 درجات نهاية السنة
      </h2>

      <div className="final-desktop">
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "1250px",
            }}
          >
            <thead>
              <tr>
                <th style={th}>المادة</th>
                <th style={th}>الشهر الأول</th>
                <th style={th}>الشهر الثاني</th>
                <th style={th}>معدل الفصل الأول</th>
                <th style={th}>امتحان نصف السنة</th>
                <th style={th}>الشهر الثالث</th>
                <th style={th}>الشهر الرابع</th>
                <th style={th}>معدل الفصل الثاني</th>
                <th style={th}>السعي السنوي</th>
                <th style={th}>الامتحان النهائي</th>
                <th style={th}>الدرجة النهائية</th>
                <th style={th}>الحالة</th>
              </tr>
            </thead>

            <tbody>
              {subjects.map((subject) => {
                const { row, finalExam, finalGrade, status } =
                  getRowData(subject);

                return (
                  <tr key={subject}>
                    <td style={td}>{subject}</td>
                    <td style={td}>{show(row.month1)}</td>
                    <td style={td}>{show(row.month2)}</td>
                    <td
                      style={{
                        ...td,
                        background: "#F8FAFC",
                        fontWeight: "bold",
                        color: "#2563EB",
                      }}
                    >
                      {show(row.firstTerm)}
                    </td>
                    <td style={td}>{show(row.midYear)}</td>
                    <td style={td}>{show(row.month3)}</td>
                    <td style={td}>{show(row.month4)}</td>
                    <td style={td}>{show(row.secondTerm)}</td>
                    <td
                      style={{
                        ...td,
                        background: "#FFF7ED",
                        fontWeight: "bold",
                      }}
                    >
                      {show(row.yearly)}
                    </td>
                    <td style={td}>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={finalExam}
                        onChange={(e) =>
                          onFinalExamChange(
                            subject,
                            cleanGrade(e.target.value)
                          )
                        }
                        style={inputStyle}
                      />
                    </td>
                    <td
                      style={{
                        ...td,
                        fontWeight: "bold",
                        color: "#2563EB",
                      }}
                    >
                      {show(finalGrade)}
                    </td>
                    <td
                      style={{
                        ...td,
                        fontWeight: "bold",
                        color:
                          status === "ناجحة"
                            ? "#15803D"
                            : status === "راسبة"
                            ? "#DC2626"
                            : "#64748B",
                      }}
                    >
                      {status || "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="final-mobile">
        {subjects.map((subject) => {
          const { row, finalExam, finalGrade, status } =
            getRowData(subject);

          return (
            <div
              key={subject}
              style={{
                border: "1px solid #E2E8F0",
                borderRadius: "12px",
                padding: "10px",
                marginBottom: "10px",
                background: "#fff",
                boxShadow: "0 3px 10px rgba(15,23,42,.06)",
              }}
            >
              <div
                style={{
                  color: "#E91E63",
                  fontWeight: "bold",
                  textAlign: "center",
                  marginBottom: "8px",
                  fontSize: "14px",
                }}
              >
                📚 {subject}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "5px",
                  marginBottom: "5px",
                }}
              >
                {mobileBox("الشهر الأول", row.month1)}
                {mobileBox("الشهر الثاني", row.month2)}
                {mobileBox(
                  "معدل الأول",
                  row.firstTerm,
                  "#EFF6FF",
                  "#2563EB"
                )}
                {mobileBox("نصف السنة", row.midYear)}
                {mobileBox("الشهر الثالث", row.month3)}
                {mobileBox("الشهر الرابع", row.month4)}
                {mobileBox("معدل الثاني", row.secondTerm)}
                {mobileBox(
                  "السعي السنوي",
                  row.yearly,
                  "#FFF7ED",
                  "#C2410C"
                )}
                <div
                  style={{
                    background: "#F0FDF4",
                    borderRadius: "8px",
                    padding: "7px 4px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "9px",
                      color: "#64748B",
                      marginBottom: "4px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    الامتحان النهائي
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={finalExam}
                    onChange={(e) =>
                      onFinalExamChange(
                        subject,
                        cleanGrade(e.target.value)
                      )
                    }
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "3px",
                      textAlign: "center",
                      border: "1px solid #86EFAC",
                      borderRadius: "5px",
                      fontSize: "13px",
                      fontWeight: "bold",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "5px",
                }}
              >
                {mobileBox(
                  "الدرجة النهائية",
                  finalGrade,
                  "#EFF6FF",
                  "#2563EB"
                )}
                {mobileBox(
                  "الحالة",
                  status || "—",
                  status === "ناجحة"
                    ? "#F0FDF4"
                    : status === "راسبة"
                    ? "#FEF2F2"
                    : "#F8FAFC",
                  status === "ناجحة"
                    ? "#15803D"
                    : status === "راسبة"
                    ? "#DC2626"
                    : "#64748B"
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .final-mobile { display: none; }
        .final-desktop { display: block; }

        @media (max-width: 700px) {
          .final-desktop { display: none; }
          .final-mobile { display: block; }
        }
      `}</style>
    </div>
  );
}
