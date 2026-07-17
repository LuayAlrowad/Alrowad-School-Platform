import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Students from "./components/students/StudentsPro";
import Fees from "./components/Fees";
import Attendance from "./components/Attendance";
import Grades from "./components/Grades";
import Homework from "./components/Homework";
import Exams from "./components/Exams";
import Badges from "./components/Badges";
import Parents from "./components/parents/ParentsPro";
import Teachers from "./components/Teachers";
import Reports from "./components/Reports";
import Settings from "./components/Settings";
import AlrowadAI from "./components/AlrowadAI";

const pages = {
  dashboard: Dashboard,
  students: Students,
  fees: Fees,
  attendance: Attendance,
  grades: Grades,
  homework: Homework,
  exams: Exams,
  badges: Badges,
  parents: Parents,
  teachers: Teachers,
  reports: Reports,
  ai: AlrowadAI,
  settings: Settings,
};

function App() {
  const [page, setPage] = useState("dashboard");
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  const ActivePage = pages[page] || Dashboard;

  if (showSplash) {
    return (
      <div dir="rtl" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at top, #7e22ce 0%, #4c1d95 38%, #1e1b4b 100%)", color: "#fff" }}>
        <style>{`
          @keyframes royalLogo { 0% { opacity: 0; transform: scale(.65) translateY(18px); } 60% { opacity: 1; transform: scale(1.06); } 100% { opacity: 1; transform: scale(1); } }
          @keyframes royalText { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes royalGlow { 0%,100% { box-shadow: 0 0 24px rgba(250,204,21,.28); } 50% { box-shadow: 0 0 48px rgba(250,204,21,.55); } }
          @keyframes royalDot { 0%,80%,100% { transform: scale(.65); opacity: .45; } 40% { transform: scale(1); opacity: 1; } }
        `}</style>
        <div style={{ textAlign: "center", padding: "28px 20px", width: "100%" }}>
          <div style={{ width: "132px", height: "132px", margin: "0 auto 22px", borderRadius: "50%", border: "3px solid #facc15", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", animation: "royalLogo 1s ease both, royalGlow 1.8s ease-in-out infinite" }}>
            <div><div style={{ fontSize: "34px" }}>👑</div><div style={{ fontSize: "52px", lineHeight: .8, fontWeight: 900, color: "#7e22ce", fontFamily: "Georgia, serif" }}>R</div></div>
          </div>
          <div style={{ animation: "royalText .8s .45s ease both" }}>
            <h1 style={{ margin: 0, fontSize: "clamp(29px, 8vw, 44px)", color: "#facc15", fontWeight: 900 }}>منصة الرواد</h1>
            <div style={{ width: "120px", height: "2px", margin: "13px auto", background: "linear-gradient(90deg, transparent, #facc15, transparent)" }} />
            <p style={{ margin: 0, fontSize: "16px", fontWeight: 700 }}>ثانوية الرواد الأهلية للبنات</p>
            <p style={{ margin: "7px 0 0", fontSize: "12px", color: "#ddd6fe" }}>نظام الإدارة المدرسية الذكي</p>
            <div style={{ marginTop: "30px", display: "flex", justifyContent: "center", gap: "8px" }}>
              {[0,1,2].map((dot) => <span key={dot} style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#facc15", animation: `royalDot 1.2s ${dot * .18}s infinite ease-in-out` }} />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        direction: "rtl",
      }}
    >
      <Sidebar setPage={setPage} />

      <main
        style={{
          flex: 1,
          minWidth: 0,
          background: "#f8fafc",
        }}
      >
        <Navbar />
        <ActivePage />
      </main>
    </div>
  );
}

export default App;
