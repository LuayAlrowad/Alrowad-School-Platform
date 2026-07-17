import { useEffect, useState } from "react";

const menuItems = [
  { page: "dashboard", label: "🏠 الرئيسية" },
  { page: "students", label: "👩‍🎓 الطالبات" },
  { page: "fees", label: "💰 الأقساط" },
  { page: "attendance", label: "📅 الحضور" },
  { page: "grades", label: "📚 الدرجات" },
  { page: "homework", label: "📝 الواجبات" },
  { page: "exams", label: "🧪 الامتحانات" },
  { page: "badges", label: "🪪 الباجات" },
  { page: "parents", label: "👨‍👩‍👧 شؤون أولياء الأمور" },
  { page: "teachers", label: "👩‍🏫 المدرسات" },
  { page: "reports", label: "📄 التقارير" },
  { page: "ai", label: "🤖 مساعد الرواد الذكي" },
  { page: "settings", label: "⚙️ الإعدادات" },
];

export default function Sidebar({ setPage }) {
  const [logo, setLogo] = useState("");
  const [schoolName, setSchoolName] = useState("منصة الرواد");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);

    const loadSettings = () => {
      setLogo(localStorage.getItem("schoolLogo") || "");

      try {
        const savedSettings = localStorage.getItem("settings");
        const settings = savedSettings
          ? JSON.parse(savedSettings)
          : {};

        setSchoolName(settings.schoolName || "منصة الرواد");
      } catch {
        setSchoolName("منصة الرواد");
      }
    };

    loadSettings();
    window.addEventListener("focus", loadSettings);

    return () => {
      window.removeEventListener("focus", loadSettings);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handlePageChange = (page) => {
    setPage(page);
    if (isMobile) setIsOpen(false);
  };

  return (
    <>
      {isMobile && (
        <button type="button" onClick={() => setIsOpen((open) => !open)}
          aria-label="فتح القائمة"
          style={{ position:"fixed", top:"12px", right:"12px", zIndex:1002,
            width:"44px", height:"44px", border:"none", borderRadius:"12px",
            background:"#1e40af", color:"#fff", fontSize:"24px",
            cursor:"pointer", boxShadow:"0 4px 14px rgba(0,0,0,.22)" }}>
          {isOpen ? "✕" : "☰"}
        </button>
      )}

      {isMobile && isOpen && (
        <div onClick={() => setIsOpen(false)}
          style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.35)", zIndex:1000 }} />
      )}

      <aside style={{
        width:"250px", boxSizing:"border-box", background:"#1e40af", color:"#fff",
        minHeight:"100vh", padding:"20px", flexShrink:0,
        ...(isMobile ? {
          position:"fixed", top:0, right:0, bottom:0, zIndex:1001,
          overflowY:"auto",
          transform:isOpen ? "translateX(0)" : "translateX(105%)",
          transition:"transform .25s ease",
          boxShadow:isOpen ? "-8px 0 24px rgba(0,0,0,.22)" : "none"
        } : {})
      }}>
        <div style={{ textAlign:"center", marginBottom:"25px" }}>
          {logo ? (
            <img src={logo} alt="شعار المدرسة"
              style={{ width:"70px", height:"70px", borderRadius:"12px",
                objectFit:"cover", marginBottom:"10px" }} />
          ) : (
            <div style={{ fontSize:"45px" }}>🏫</div>
          )}
          <h2 style={{ fontSize:"22px", margin:0, overflowWrap:"anywhere" }}>
            {schoolName}
          </h2>
        </div>

        <nav>
          <ul style={{ listStyle:"none", padding:0, margin:0 }}>
            {menuItems.map((item) => (
              <li key={item.page} style={{ marginBottom:"8px" }}>
                <button type="button" onClick={() => handlePageChange(item.page)}
                  style={{ width:"100%", padding:"11px 12px", background:"transparent",
                    color:"#fff", border:"none", borderRadius:"8px", cursor:"pointer",
                    textAlign:"right", fontSize:"16px" }}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
