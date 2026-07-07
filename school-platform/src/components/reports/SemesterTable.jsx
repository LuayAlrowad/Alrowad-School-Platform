export default function SemesterTable() {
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
          background: "#d81b60",
          color: "#fff",
          padding: "14px",
          textAlign: "center",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        📋 السجل الفصلي للطالبة
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#fde7f0",
            }}
          >
            <th>المادة</th>
            <th>الشهر الأول</th>
            <th>الشهر الثاني</th>
            <th>معدل الفصل الأول</th>
            <th>نصف السنة</th>
            <th>الشهر الثالث</th>
            <th>الشهر الرابع</th>
            <th>معدل الفصل الثاني</th>
            <th>السعي السنوي</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>اللغة العربية</td>
            <td>95</td>
            <td>94</td>
            <td><b>95</b></td>
            <td>96</td>
            <td>94</td>
            <td>96</td>
            <td><b>95</b></td>
            <td><b>95</b></td>
          </tr>

          <tr
            style={{
              background: "#fff7fb",
            }}
          >
            <td>اللغة الإنكليزية</td>
            <td>88</td>
            <td>90</td>
            <td><b>89</b></td>
            <td>91</td>
            <td>92</td>
            <td>90</td>
            <td><b>91</b></td>
            <td><b>90</b></td>
          </tr>

        </tbody>

      </table>
    </div>
  );
}