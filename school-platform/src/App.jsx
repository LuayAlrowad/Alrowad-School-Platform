import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Students from "./components/students/StudentsPro";
import Fees from "./components/Fees";
import Attendance from "./components/Attendance";
import Grades from "./components/Grades";
import Teachers from "./components/Teachers";
import Settings from "./components/Settings";
import Reports from "./components/Reports";
function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar setPage={setPage} />

      <div style={{ flex: 1 }}>
        <Navbar />

 {page === "dashboard" && <Dashboard />}
 {page === "students" && <Students />}
 {page === "fees" && <Fees />}
 {page === "attendance" && <Attendance />}
 {page === "grades" && <Grades />}
 {page === "teachers" && <Teachers />}
 {page === "settings" && <Settings />}
 {page === "reports" && <Reports />}
      </div>
    </div>
  );
}

export default App;