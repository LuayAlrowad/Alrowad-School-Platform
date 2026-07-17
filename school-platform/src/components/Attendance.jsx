import { useEffect, useRef, useState } from "react";

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [scanCode, setScanCode] = useState("");
  const [scanMessage, setScanMessage] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
  const scanInputRef = useRef(null);

  const emptyForm = {
    studentId: "",
    studentName: "",
    date: "",
    status: "حاضر",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const loadData = () => {
      setStudents(JSON.parse(localStorage.getItem("students")) || []);
      setAttendance(JSON.parse(localStorage.getItem("attendance")) || []);
    };

    loadData();
    window.addEventListener("focus", loadData);

    return () => window.removeEventListener("focus", loadData);
  }, []);

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    scanInputRef.current?.focus();
  }, []);

  const scannerBufferRef = useRef("");
  const scannerTimerRef = useRef(null);

  useEffect(() => {
    const handleScannerKey = (e) => {
      if (e.key === "Enter") {
        const code = scannerBufferRef.current.trim();

        if (code) {
          e.preventDefault();
          setScanCode(code);
          scannerBufferRef.current = "";
          setTimeout(() => processScannedCode(code), 0);
        }
        return;
      }

      if (e.key.length === 1) {
        scannerBufferRef.current += e.key;
        clearTimeout(scannerTimerRef.current);
        scannerTimerRef.current = setTimeout(() => {
          scannerBufferRef.current = "";
        }, 500);
      }
    };

    window.addEventListener("keydown", handleScannerKey);

    return () => {
      window.removeEventListener("keydown", handleScannerKey);
      clearTimeout(scannerTimerRef.current);
    };
  }, [students, attendance]);

  const today = () => new Date().toLocaleDateString("en-CA");
  const currentTime = () =>
    new Date().toLocaleTimeString("ar-IQ", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const present = attendance.filter((record) => record.status === "حاضر").length;
  const absent = attendance.filter((record) => record.status === "غائب").length;
  const late = attendance.filter((record) => record.status === "متأخر").length;

  const selectStudent = (e) => {
    const student = students.find(
      (item) => String(item.id) === String(e.target.value)
    );

    if (!student) {
      setForm((current) => ({
        ...current,
        studentId: "",
        studentName: "",
      }));
      return;
    }

    setForm((current) => ({
      ...current,
      studentId: student.id,
      studentName: student.name,
    }));
  };

  const saveAttendance = () => {
    if (!form.studentId || !form.date) {
      alert("اختر الطالبة والتاريخ");
      return;
    }

    const duplicate = attendance.some(
      (record) =>
        String(record.studentId) === String(form.studentId) &&
        record.date === form.date
    );

    if (duplicate) {
      alert("تم تسجيل حضور هذه الطالبة لهذا التاريخ مسبقاً");
      return;
    }

    const record = {
      id: Date.now(),
      studentId: form.studentId,
      studentName: form.studentName,
      date: form.date,
      status: form.status,
      source: "يدوي",
    };

    setAttendance((current) => [...current, record]);
    setForm(emptyForm);
  };

  const findStudentFromScan = (rawValue) => {
    const value = rawValue.trim();
    let parsed = null;

    try {
      parsed = JSON.parse(value);
    } catch {
      parsed = null;
    }

    const candidates = parsed
      ? [
          parsed.id,
          parsed.studentId,
          parsed.studentNo,
          parsed.examNo,
          parsed.name,
        ]
      : [value];

    return students.find((student) =>
      candidates.some(
        (candidate) =>
          candidate !== undefined &&
          candidate !== null &&
          String(candidate).trim() !== "" &&
          [
            student.id,
            student.studentId,
            student.studentNo,
            student.examNo,
            student.name,
          ].some(
            (studentValue) =>
              studentValue !== undefined &&
              studentValue !== null &&
              String(studentValue).trim() === String(candidate).trim()
          )
      )
    );
  };

  const processScannedCode = (code) => {
    const student = findStudentFromScan(code);

    if (!student) {
      setScanMessage("❌ لم يتم العثور على الطالبة لهذا الكود");
      setScanCode("");
      return;
    }

    const date = today();
    const time = currentTime();

    setAttendance((current) => {
      const existingIndex = current.findIndex(
        (record) =>
          String(record.studentId) === String(student.id) &&
          record.date === date &&
          record.source === "QR"
      );

      if (existingIndex === -1) {
        setScanMessage(`✅ تم تسجيل دخول الطالبة: ${student.name} — ${time}`);
        return [
          ...current,
          {
            id: Date.now(),
            studentId: student.id,
            studentName: student.name,
            date,
            status: "حاضر",
            entryTime: time,
            exitTime: "",
            source: "QR",
          },
        ];
      }

      const existing = current[existingIndex];

      if (!existing.exitTime) {
        const updated = [...current];
        updated[existingIndex] = { ...existing, exitTime: time };
        setScanMessage(`🚪 تم تسجيل خروج الطالبة: ${student.name} — ${time}`);
        return updated;
      }

      setScanMessage(`⚠️ تم تسجيل دخول وخروج ${student.name} لهذا اليوم مسبقاً`);
      return current;
    });

    setScanCode("");
  };

  const handleScan = () => {
    if (!scanCode.trim()) return;
    processScannedCode(scanCode);
    setTimeout(() => scanInputRef.current?.focus(), 0);
  };

  const removeAttendance = (id) => {
    if (!window.confirm("حذف سجل الحضور؟")) return;
    setAttendance((current) =>
      current.filter((record) => record.id !== id)
    );
  };

  return (
    <div style={{ padding: isMobile ? "12px" : "20px", boxSizing: "border-box", width: "100%" }}>
      <h2>📅 إدارة الحضور</h2>

      <div
        style={{
          background: "#fff",
          border: "2px solid #2563eb",
          borderRadius: "14px",
          padding: isMobile ? "10px" : "18px",
          marginTop: "18px",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
        }}
      >
        <h3 style={{ margin: isMobile ? "0 0 6px" : "0" }}>📷 تسجيل الدخول والخروج بالـ QR</h3>
        <p style={{ margin: "8px 0", color: "#475569", fontSize: isMobile ? "12px" : undefined }}>
          مرّر كارت الطالبة أمام جهاز الباركود. أول قراءة تسجل الدخول والثانية تسجل الخروج.
        </p>

        <input
          ref={scanInputRef}
          value={scanCode}
          onChange={(e) => setScanCode(e.target.value)}
          placeholder="جاهز لقراءة كود الطالبة..."
          autoFocus
          style={{ ...inputStyle, width: "100%", boxSizing: "border-box" }}
        />

        {scanMessage && (
          <div
            style={{
              marginTop: "12px",
              padding: "12px",
              borderRadius: "8px",
              background: "#eff6ff",
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            {scanMessage}
          </div>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(3, minmax(0, 1fr))" : "repeat(auto-fit, minmax(220px, 1fr))",
          gap: isMobile ? "6px" : "15px",
          margin: isMobile ? "10px 0" : "20px 0",
        }}
      >
        <SummaryCard title="✅ الحاضرات" value={present} background="#dcfce7" border="#16a34a" />
        <SummaryCard title="❌ الغائبات" value={absent} background="#fee2e2" border="#dc2626" />
        <SummaryCard title="⏰ المتأخرات" value={late} background="#fef3c7" border="#f59e0b" />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(240px, 1fr))",
          gap: isMobile ? "8px" : "15px",
          marginTop: isMobile ? "10px" : "20px",
        }}
      >
        <select value={form.studentId} onChange={selectStudent} style={inputStyle}>
          <option value="">اختر الطالبة</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm((current) => ({ ...current, date: e.target.value }))
          }
          style={inputStyle}
        />

        <select
          value={form.status}
          onChange={(e) =>
            setForm((current) => ({ ...current, status: e.target.value }))
          }
          style={inputStyle}
        >
          <option value="حاضر">حاضر</option>
          <option value="غائب">غائب</option>
          <option value="متأخر">متأخر</option>
        </select>
      </div>

      <button
        onClick={saveAttendance}
        style={{
          marginTop: isMobile ? "10px" : "20px",
          padding: "12px",
          width: "100%",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        💾 حفظ الحضور
      </button>

      {isMobile ? (
        <div style={{ display: "grid", gap: "8px", marginTop: "12px" }}>
          {attendance.length === 0 ? (
            <div style={mobileCardStyle}>لا توجد سجلات حضور</div>
          ) : (
            attendance.map((record) => (
              <div key={record.id} style={mobileCardStyle}>
                <div style={{ fontWeight: "bold", color: "#2563eb", marginBottom: "7px" }}>
                  👩‍🎓 {record.studentName}
                </div>
                <div style={mobileInfoStyle}>
                  <span><b>التاريخ:</b> {record.date}</span>
                  <span><b>الحالة:</b> {record.status}</span>
                  <span><b>الدخول:</b> {record.entryTime || "—"}</span>
                  <span><b>الخروج:</b> {record.exitTime || "—"}</span>
                  <span><b>المصدر:</b> {record.source || "يدوي"}</span>
                </div>
                <button onClick={() => removeAttendance(record.id)} style={deleteButtonStyle}>
                  🗑️ حذف السجل
                </button>
              </div>
            ))
          )}
        </div>
      ) : (
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            marginTop: "20px",
            borderCollapse: "collapse",
            background: "#fff",
            boxShadow: "0 2px 10px rgba(0,0,0,.08)",
          }}
        >
          <thead style={{ background: "#2563eb", color: "#fff" }}>
            <tr>
              <th style={cellStyle}>الطالبة</th>
              <th style={cellStyle}>التاريخ</th>
              <th style={cellStyle}>الحالة</th>
              <th style={cellStyle}>الدخول</th>
              <th style={cellStyle}>الخروج</th>
              <th style={cellStyle}>المصدر</th>
              <th style={cellStyle}>إجراء</th>
            </tr>
          </thead>

          <tbody>
            {attendance.length === 0 ? (
              <tr>
                <td style={cellStyle} colSpan="7">لا توجد سجلات حضور</td>
              </tr>
            ) : (
              attendance.map((record) => (
                <tr key={record.id}>
                  <td style={cellStyle}>{record.studentName}</td>
                  <td style={cellStyle}>{record.date}</td>
                  <td
                    style={{
                      ...cellStyle,
                      fontWeight: "bold",
                      color:
                        record.status === "حاضر"
                          ? "#16a34a"
                          : record.status === "غائب"
                          ? "#dc2626"
                          : "#d97706",
                    }}
                  >
                    {record.status}
                  </td>
                  <td style={cellStyle}>{record.entryTime || "—"}</td>
                  <td style={cellStyle}>{record.exitTime || "—"}</td>
                  <td style={cellStyle}>{record.source || "يدوي"}</td>
                  <td style={cellStyle}>
                    <button
                      onClick={() => removeAttendance(record.id)}
                      style={{
                        background: "#dc2626",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, background, border, compact = false }) {
  return (
    <div
      style={{
        background,
        padding: compact ? "7px 3px" : "15px",
        minHeight: compact ? "64px" : undefined,
        borderRadius: "10px",
        textAlign: "center",
        border: `2px solid ${border}`,
      }}
    >
      <h3 style={{ margin: compact ? "0 0 4px" : undefined, fontSize: compact ? "11px" : undefined }}>{title}</h3>
      <h1 style={{ color: border, margin: compact ? 0 : undefined, fontSize: compact ? "18px" : undefined }}>{value}</h1>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  fontSize: "16px",
};

const cellStyle = {
  padding: "10px",
  textAlign: "center",
  borderBottom: "1px solid #e2e8f0",
  whiteSpace: "nowrap",
};


const mobileCardStyle = {
  background: "#fff",
  borderRadius: "12px",
  padding: "12px",
  boxShadow: "0 3px 10px rgba(0,0,0,.08)",
  borderTop: "3px solid #2563eb",
};

const mobileInfoStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "7px",
  fontSize: "12px",
  lineHeight: 1.6,
};

const deleteButtonStyle = {
  width: "100%",
  marginTop: "9px",
  background: "#dc2626",
  color: "#fff",
  border: "none",
  padding: "8px",
  borderRadius: "7px",
  cursor: "pointer",
  fontWeight: "bold",
};
