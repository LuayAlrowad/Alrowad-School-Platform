export default function FinalTable() {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "2px solid #d4af37",
        borderRadius: "18px",
        overflow: "hidden",
        marginBottom: "30px",
      }}
    >
      <div
        style={{
          background: "#c2185b",
          color: "#fff",
          padding: "14px",
          textAlign: "center",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        🎓 السجل النهائي للطالبة
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr style={{ background: "#fde7f0" }}>
            <th>المادة</th>
            <th>السعي السنوي</th>
            <th>الامتحان النهائي</th>
            <th>الدرجة النهائية</th>
            <th>القرار</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>اللغة العربية</td>
            <td>95</td>
            <td>94</td>
            <td>
              <strong style={{ color: "#2e7d32" }}>
                ⭐ 94
              </strong>
            </td>
            <td style={{ color: "#2e7d32" }}>
              ناجحة
            </td>
          </tr>

          <tr style={{ background: "#fff7fb" }}>
            <td>اللغة الإنكليزية</td>
            <td>90</td>
            <td>89</td>
            <td>
              <strong style={{ color: "#2e7d32" }}>
                89
              </strong>
            </td>
            <td style={{ color: "#2e7d32" }}>
              ناجحة
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}