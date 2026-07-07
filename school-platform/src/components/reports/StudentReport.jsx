import { useMemo } from "react";
import ReportHeader from "./ReportHeader";
import StudentInfoCard from "./StudentInfoCard";
import SemesterTable from "./SemesterTable";
import FinalTable from "./FinalTable";
import ResultSummary from "./ResultSummary";
import ReportFooter from "./ReportFooter";

export default function StudentReport({
  student,
  semesterData = [],
  finalData = [],
}) {
  const reportDate = useMemo(() => {
    return new Date().toLocaleDateString("ar-IQ");
  }, []);

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "40px auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 10px 25px rgba(0,0,0,.12)",
      }}
    >
      <ReportHeader />

      <StudentInfoCard student={student} />

      <SemesterTable rows={semesterData} />

      <FinalTable rows={finalData} />

      <ResultSummary rows={finalData} />

      <ReportFooter reportDate={reportDate} />
    </div>
  );
}