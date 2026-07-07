import { useState, useEffect } from "react";

const average = (a, b) => {
  if (a === "" && b === "") return "";

  const x = Number(a) || 0;
  const y = Number(b) || 0;

  return ((x + y) / 2).toFixed(2);
};

export default function HalfYearTable({
  studentId,
  subjects = [],
}) {

  const createRows = () =>
    subjects.map((subject) => ({
      subject,
      month1: "",
      month2: "",
      firstTerm: "",
      midYear: "",
      month3: "",
      month4: "",
      secondTerm: "",
      yearly: "",
    }));

  const [rows, setRows] = useState(createRows());

  // تحميل البيانات
  useEffect(() => {
    if (!studentId) return;

    const allData =
      JSON.parse(localStorage.getItem("halfYearTable")) || {};

    if (allData[studentId]) {
      setRows(allData[studentId]);
    } else {
      setRows(createRows());
    }
  }, [studentId, subjects]);

  // حفظ الجدول
  useEffect(() => {
    if (!studentId) return;

    const allData =
      JSON.parse(localStorage.getItem("halfYearTable")) || {};

    allData[studentId] = rows;

    localStorage.setItem(
      "halfYearTable",
      JSON.stringify(allData)
    );
  }, [rows, studentId]);

  const update = (index, key, value) => {

    const newRows = [...rows];

    newRows[index][key] = value;

    // معدل الفصل الأول
    newRows[index].firstTerm = average(
      newRows[index].month1,
      newRows[index].month2
    );

    // معدل الفصل الثاني
    newRows[index].secondTerm = average(
      newRows[index].month3,
      newRows[index].month4
    );

    const first = Number(newRows[index].firstTerm) || 0;
    const mid = Number(newRows[index].midYear) || 0;
    const second = Number(newRows[index].secondTerm) || 0;

    if (
      newRows[index].firstTerm !== "" ||
      newRows[index].midYear !== "" ||
      newRows[index].secondTerm !== ""
    ) {
      newRows[index].yearly =
        ((first + mid + second) / 3).toFixed(2);
    } else {
      newRows[index].yearly = "";
    }

    setRows(newRows);

    // تحديث grades
    const grades =
      JSON.parse(localStorage.getItem("grades")) || {};

    if (!grades[studentId]) {
      grades[studentId] = {};
    }

    newRows.forEach((row) => {

      if (!grades[studentId][row.subject]) {
        grades[studentId][row.subject] = {};
      }

      grades[studentId][row.subject] = {
        ...grades[studentId][row.subject],

        // امتحان نصف السنة
        half: row.midYear,

        // السعي السنوي
        year: row.yearly,
      };
    });

    localStorage.setItem(
      "grades",
      JSON.stringify(grades)
    );
  };

  return (
    <div
      style={{
        marginTop: 20,
        background: "#fff",
        padding: 20,
        borderRadius: 10,
      }}
    >
      <h2>📘 درجات نصف السنة</h2>

      <table
        border="1"
        cellPadding="8"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>المادة</th>
            <th>الشهر الأول</th>
            <th>الشهر الثاني</th>
            <th>معدل الفصل الأول</th>
            <th>امتحان نصف السنة</th>
            <th>الشهر الثالث</th>
            <th>الشهر الرابع</th>
            <th>معدل الفصل الثاني</th>
            <th>السعي السنوي</th>
          </tr>
        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr key={row.subject}>

              <td>{row.subject}</td>

              <td>
                <input
                  type="number"
                  value={row.month1}
                  onChange={(e) =>
                    update(index, "month1", e.target.value)
                  }
                  style={{ width: 70 }}
                />
              </td>

              <td>
                <input
                  type="number"
                  value={row.month2}
                  onChange={(e) =>
                    update(index, "month2", e.target.value)
                  }
                  style={{ width: 70 }}
                />
              </td>

              <td>
                <b>{row.firstTerm}</b>
              </td>

              <td>
                <input
                  type="number"
                  value={row.midYear}
                  onChange={(e) =>
                    update(index, "midYear", e.target.value)
                  }
                  style={{ width: 70 }}
                />
              </td>

              <td>
                <input
                  type="number"
                  value={row.month3}
                  onChange={(e) =>
                    update(index, "month3", e.target.value)
                  }
                  style={{ width: 70 }}
                />
              </td>

              <td>
                <input
                  type="number"
                  value={row.month4}
                  onChange={(e) =>
                    update(index, "month4", e.target.value)
                  }
                  style={{ width: 70 }}
                />
              </td>

              <td>
                <b>{row.secondTerm}</b>
              </td>

              <td>
                <b>{row.yearly}</b>
              </td>

            </tr>

          ))}

        </tbody>
      </table>
    </div>
  );
}