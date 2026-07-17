import { useState } from "react";
import { calcFinal, getStatus } from "./grades/gradeCalculations";
import schoolKnowledge from "./schoolKnowledge";

export default function AlrowadAI() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "أهلًا بكِ في مساعد الرواد الذكي 🤖 اسأليني عن الطالبات أو الأقساط أو الحضور أو الدرجات.",
    },
  ]);

  const readArray = (key) => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const readObject = (key) => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "{}");
      return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch {
      return {};
    }
  };

  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[؟?]/g, "")
      .replace(/[إأآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();

  const getStudentName = (record, students) => {
    if (record?.studentName) return record.studentName;
    const student = students.find(
      (item) => String(item.id) === String(record?.studentId)
    );
    return student?.name || "طالبة غير معروفة";
  };

  const getGradeResults = (students, halfYearTable, finalTable) => {
    const results = [];

    students.forEach((student) => {
      const rows = Array.isArray(halfYearTable[student.id])
        ? halfYearTable[student.id]
        : [];
      const studentFinal = finalTable[student.id] || {};

      rows.forEach((row) => {
        const finalExam = studentFinal[row.subject]?.finalExam ?? "";
        const finalGrade =
          row.yearly === undefined ||
          row.yearly === "" ||
          finalExam === ""
            ? ""
            : calcFinal(row.yearly, finalExam);

        results.push({
          student,
          subject: row.subject,
          yearly: row.yearly,
          finalExam,
          finalGrade,
          status: finalGrade === "" ? "" : getStatus(finalGrade),
        });
      });
    });

    return results;
  };

  const getAnswer = (value) => {
    const q = normalize(value);

    const knowledgeAnswer = Object.values(schoolKnowledge).find((item) => {
      if (!item?.answer || !Array.isArray(item.phrases)) return false;
      return item.phrases.some((phrase) => {
        const p = normalize(phrase);
        return q === p || q.includes(p) || p.includes(q);
      });
    });

    if (knowledgeAnswer) {
      return knowledgeAnswer.answer;
    }
    const students = readArray("students");
    const fees = readArray("fees");
    const attendance = readArray("attendance");
    const halfYearTable = readObject("halfYearTable");
    const finalTable = readObject("finalTable");
    const gradeResults = getGradeResults(students, halfYearTable, finalTable);

    const namedStudent = students.find(
      (student) => student.name && q.includes(normalize(student.name))
    );

    const tuitionStages = [
      { names: ["الاول المتوسط", "اول متوسط"], fee: 1500000, label: "الأول المتوسط" },
      { names: ["الثاني المتوسط", "ثاني متوسط"], fee: 1750000, label: "الثاني المتوسط" },
      { names: ["الثالث المتوسط", "ثالث متوسط"], fee: 2000000, label: "الثالث المتوسط" },
      { names: ["الرابع العلمي", "رابع علمي"], fee: 2000000, label: "الرابع العلمي" },
      { names: ["الرابع الادبي", "رابع ادبي"], fee: 1750000, label: "الرابع الأدبي" },
      { names: ["الخامس العلمي", "خامس علمي"], fee: 2000000, label: "الخامس العلمي" },
      { names: ["الخامس الادبي", "خامس ادبي"], fee: 1750000, label: "الخامس الأدبي" },
      { names: ["السادس العلمي", "سادس علمي"], fee: 2250000, label: "السادس العلمي" },
      { names: ["السادس الادبي", "سادس ادبي"], fee: 2000000, label: "السادس الأدبي" },
    ];

    if (q.includes("قسط") || q.includes("اجور") || q.includes("رسوم")) {
      let matchedStage = tuitionStages.find((stage) =>
        stage.names.some((name) => q.includes(normalize(name)))
      );

      if (!matchedStage && (q.includes("الاول") || q.includes("اول"))) {
        matchedStage = tuitionStages[0];
      } else if (!matchedStage && (q.includes("الثاني") || q.includes("ثاني"))) {
        matchedStage = tuitionStages[1];
      } else if (!matchedStage && (q.includes("الثالث") || q.includes("ثالث"))) {
        matchedStage = tuitionStages[2];
      }

      if (matchedStage) {
        return `قسط ${matchedStage.label} هو ${matchedStage.fee.toLocaleString("ar-IQ")} دينار عراقي، ويشمل الزي المدرسي والكتب.`;
      }

      if (
        q.includes("الرابع") ||
        q.includes("الخامس") ||
        q.includes("السادس")
      ) {
        return "حدد الفرع لو سمحت: علمي أم أدبي؟";
      }
    }

    if (
      q.includes("عدد الطالبات") ||
      q === "كم طالبه" ||
      q === "كم طالبه لدينا" ||
      q === "كم طالبه عندنا"
    ) {
      return `عدد الطالبات المسجلات في المنصة هو ${students.length} طالبة.`;
    }

    if (
      q.includes("من الغائبات") ||
      q.includes("اسماء الغائبات") ||
      q.includes("من الغايبات")
    ) {
      const records = attendance.filter(
        (record) => normalize(record.status) === "غائب"
      );
      if (records.length === 0)
        return "لا توجد طالبات غائبات مسجلات حاليًا.";
      return records
        .map(
          (record) =>
            `${getStudentName(record, students)} — ${record.date || "بدون تاريخ"}`
        )
        .join("\n");
    }

    if (
      q.includes("كم غائبه") ||
      q.includes("عدد الغائبات") ||
      q.includes("كم غياب")
    ) {
      const count = attendance.filter(
        (record) => normalize(record.status) === "غائب"
      ).length;
      return `عدد سجلات الغياب المسجلة هو ${count}.`;
    }

    if (
      q.includes("من المتاخرات") ||
      q.includes("اسماء المتاخرات")
    ) {
      const records = attendance.filter(
        (record) => normalize(record.status) === "متاخر"
      );
      if (records.length === 0)
        return "لا توجد طالبات متأخرات مسجلات حاليًا.";
      return records
        .map(
          (record) =>
            `${getStudentName(record, students)} — ${record.date || "بدون تاريخ"}`
        )
        .join("\n");
    }

    if (
      namedStudent &&
      (q.includes("غياب") ||
        q.includes("حضور") ||
        q.includes("تاخير") ||
        q.includes("متاخر"))
    ) {
      const records = attendance.filter(
        (record) => String(record.studentId) === String(namedStudent.id)
      );
      const present = records.filter(
        (record) => normalize(record.status) === "حاضر"
      ).length;
      const absent = records.filter(
        (record) => normalize(record.status) === "غائب"
      ).length;
      const late = records.filter(
        (record) => normalize(record.status) === "متاخر"
      ).length;
      return `${namedStudent.name}: حضور ${present}، غياب ${absent}، تأخير ${late}.`;
    }

    if (q.includes("الحضور") || q.includes("الغياب")) {
      const present = attendance.filter(
        (record) => normalize(record.status) === "حاضر"
      ).length;
      const absent = attendance.filter(
        (record) => normalize(record.status) === "غائب"
      ).length;
      const late = attendance.filter(
        (record) => normalize(record.status) === "متاخر"
      ).length;
      return `ملخص الحضور: حاضر ${present}، غائب ${absent}، متأخر ${late}.`;
    }

    if (
      q.includes("قسط") ||
      q.includes("اقساط") ||
      q.includes("الاقساط")
    ) {
      if (namedStudent) {
        const records = fees.filter(
          (item) =>
            String(item.studentId) === String(namedStudent.id) ||
            normalize(item.studentName) === normalize(namedStudent.name)
        );

        if (records.length === 0)
          return `لا توجد دفعات أقساط مسجلة للطالبة ${namedStudent.name}.`;

        const paid = records.reduce((sum, item) => {
          const amount = Number(
            item.amount ??
              item.paid ??
              item.payment ??
              item.value ??
              item.paidAmount ??
              0
          );
          return sum + (Number.isFinite(amount) ? amount : 0);
        }, 0);

        return `${namedStudent.name}: عدد الدفعات ${records.length}، وإجمالي المدفوع ${paid.toLocaleString(
          "ar-IQ"
        )} د.ع.`;
      }

      if (fees.length === 0)
        return "لا توجد دفعات أقساط مسجلة حاليًا في المنصة.";

      const totalPaid = fees.reduce((sum, item) => {
        const amount = Number(
          item.amount ??
            item.paid ??
            item.payment ??
            item.value ??
            item.paidAmount ??
            0
        );
        return sum + (Number.isFinite(amount) ? amount : 0);
      }, 0);

      return `عدد دفعات الأقساط المسجلة هو ${fees.length} دفعة، وإجمالي المبالغ المسجلة ${totalPaid.toLocaleString(
        "ar-IQ"
      )} د.ع.`;
    }

    if (namedStudent && q.includes("درج")) {
      const studentGrades = gradeResults.filter(
        (item) => String(item.student.id) === String(namedStudent.id)
      );

      const subjectResult = studentGrades.find((item) =>
        q.includes(normalize(item.subject))
      );

      if (subjectResult) {
        if (subjectResult.finalGrade === "")
          return `لا توجد درجة نهائية مكتملة للطالبة ${namedStudent.name} في مادة ${subjectResult.subject}.`;
        return `${namedStudent.name} — ${subjectResult.subject}: السعي السنوي ${subjectResult.yearly}، الامتحان النهائي ${subjectResult.finalExam}، الدرجة النهائية ${subjectResult.finalGrade}، الحالة ${subjectResult.status}.`;
      }

      if (studentGrades.length === 0)
        return `لا توجد درجات مسجلة للطالبة ${namedStudent.name}.`;

      return studentGrades
        .map((item) =>
          item.finalGrade === ""
            ? `${item.subject}: غير مكتملة`
            : `${item.subject}: ${item.finalGrade} — ${item.status}`
        )
        .join("\n");
    }

    if (
      q.includes("راسب") ||
      q.includes("راسبه") ||
      q.includes("راسبات")
    ) {
      const failedIds = [
        ...new Set(
          gradeResults
            .filter((item) => item.status === "راسبة")
            .map((item) => String(item.student.id))
        ),
      ];
      const failedStudents = students.filter((student) =>
        failedIds.includes(String(student.id))
      );

      if (q.includes("كم") || q.includes("عدد"))
        return `عدد الطالبات الراسبات حسب الدرجات النهائية المكتملة هو ${failedStudents.length} طالبة.`;

      if (failedStudents.length === 0)
        return "لا توجد طالبات راسبات حسب الدرجات النهائية المكتملة حاليًا.";

      return `الطالبات الراسبات:\n${failedStudents
        .map((student) => student.name)
        .join("\n")}`;
    }

    if (
      q.includes("ناجح") ||
      q.includes("ناجحه") ||
      q.includes("ناجحات")
    ) {
      const completedByStudent = students
        .map((student) => {
          const allRows = gradeResults.filter(
            (item) => String(item.student.id) === String(student.id)
          );
          const completedRows = allRows.filter(
            (item) => item.finalGrade !== ""
          );

          return {
            student,
            rows: completedRows,
            passed:
              allRows.length > 0 &&
              completedRows.length === allRows.length &&
              completedRows.every((item) => item.status === "ناجحة"),
          };
        })
        .filter((item) => item.passed);

      if (q.includes("كم") || q.includes("عدد"))
        return `عدد الطالبات الناجحات حسب الدرجات النهائية المكتملة هو ${completedByStudent.length} طالبة.`;

      if (completedByStudent.length === 0)
        return "لا توجد نتائج نجاح مكتملة مسجلة حاليًا.";

      return `الطالبات الناجحات:\n${completedByStudent
        .map((item) => item.student.name)
        .join("\n")}`;
    }

    if (
      q.includes("اعلى طالبه") ||
      q.includes("افضل طالبه") ||
      q.includes("الاولى")
    ) {
      const averages = students
        .map((student) => {
          const grades = gradeResults
            .filter(
              (item) =>
                String(item.student.id) === String(student.id) &&
                item.finalGrade !== ""
            )
            .map((item) => Number(item.finalGrade))
            .filter(Number.isFinite);

          return {
            student,
            average:
              grades.length > 0
                ? grades.reduce((sum, grade) => sum + grade, 0) / grades.length
                : null,
          };
        })
        .filter((item) => item.average !== null)
        .sort((a, b) => b.average - a.average);

      if (averages.length === 0)
        return "لا توجد درجات نهائية مكتملة كافية لتحديد أعلى طالبة.";

      return `أعلى طالبة حاليًا هي ${averages[0].student.name} بمعدل ${averages[0].average.toFixed(
        2
      )}.`;
    }

    if (q.includes("الدرجات") || q.includes("درجات")) {
      const completed = gradeResults.filter(
        (item) => item.finalGrade !== ""
      ).length;
      return `عدد نتائج المواد النهائية المكتملة والمسجلة هو ${completed}. ويمكنك سؤالي عن درجة طالبة باسمها أو عن الناجحات والراسبات وأعلى طالبة.`;
    }

    return "أستطيع قراءة بيانات الطالبات والأقساط والحضور والدرجات من المنصة. جرّب: كم عدد الطالبات؟ من الغائبات؟ من عليها أقساط؟ كم ناجحة؟ من الراسبات؟ أو ما درجة سها في الرياضيات؟";
  };

  const sendQuestion = () => {
    const value = question.trim();
    if (!value) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: value },
      { role: "assistant", text: getAnswer(value) },
    ]);
    setQuestion("");
  };

  return (
    <div style={{ padding: "28px", direction: "rtl" }}>
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "18px",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "22px 26px",
            background: "linear-gradient(135deg, #1e40af, #7c3aed)",
            color: "#fff",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "26px" }}>🤖 مساعد الرواد الذكي</h1>
          <p style={{ margin: "8px 0 0", opacity: 0.9 }}>
            مساعد الإدارة لتحليل بيانات منصة الرواد
          </p>
        </div>

        <div
          style={{
            minHeight: "430px",
            maxHeight: "55vh",
            overflowY: "auto",
            padding: "24px",
            background: "#f8fafc",
            whiteSpace: "pre-line",
          }}
        >
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              style={{
                display: "flex",
                justifyContent:
                  message.role === "user" ? "flex-start" : "flex-end",
                marginBottom: "14px",
              }}
            >
              <div
                style={{
                  maxWidth: "75%",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  lineHeight: 1.8,
                  background:
                    message.role === "user" ? "#dbeafe" : "#ede9fe",
                  color: "#0f172a",
                }}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            padding: "18px",
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendQuestion();
            }}
            placeholder="اكتب سؤالك هنا..."
            style={{
              flex: 1,
              padding: "13px 16px",
              border: "1px solid #cbd5e1",
              borderRadius: "10px",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <button
            type="button"
            onClick={sendQuestion}
            style={{
              padding: "0 24px",
              border: "none",
              borderRadius: "10px",
              background: "#1e40af",
              color: "#fff",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            إرسال
          </button>
        </div>
      </div>
    </div>
  );
}
