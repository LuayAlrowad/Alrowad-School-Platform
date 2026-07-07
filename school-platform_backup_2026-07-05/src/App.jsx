import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";

function App() {
const [page, setPage] = useState("dashboard");
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar setPage={setPage} />

      <div style={{ flex: 1 }}>
        <Navbar />

        {page === "dashboard" && <Dashboard />}
        {page === "students" && <Students />}
      </div>
    </div>
  );
}

export default App;