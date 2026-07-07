import { useState, useEffect } from "react";
import "./Settings.css";

const emptySettings = {
  schoolName: "",
  schoolPhone: "",
  schoolEmail: "",
  schoolAddress: "",
  managerName: "",
  managerPhone: "",
  managerEmail: "",
};

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("settings");
    return saved ? JSON.parse(saved) : emptySettings;
  });

  const [logo, setLogo] = useState(() => {
    return localStorage.getItem("schoolLogo") || "";
  });

  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setLogo(reader.result);
      localStorage.setItem("schoolLogo", reader.result);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="settings-page">
      <h2 className="settings-title">⚙️ الإعدادات</h2>

      <div className="logo-box">
        {logo ? (
          <img src={logo} alt="شعار المدرسة" />
        ) : (
          <div
            style={{
              width: "130px",
              height: "130px",
              margin: "auto",
              border: "2px dashed #999",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            🏫 لا يوجد شعار
          </div>
        )}

        <label className="logo-button">
          🖼️ تغيير شعار المدرسة
          <input
            type="file"
            accept="image/*"
            onChange={handleLogo}
          />
        </label>
      </div>

      <div className="settings-card">
        
        <h3>🏫 معلومات المدرسة</h3>
                <br />

        <input
          type="text"
          name="schoolName"
          placeholder="اسم المدرسة"
          value={settings.schoolName}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px", marginBottom: "10px" }}
        />

        <br />

        <input
          type="text"
          name="schoolPhone"
          placeholder="رقم الهاتف"
          value={settings.schoolPhone}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px", marginBottom: "10px" }}
        />

        <br />

        <input
          type="email"
          name="schoolEmail"
          placeholder="البريد الإلكتروني"
          value={settings.schoolEmail}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px", marginBottom: "10px" }}
        />

        <br />

        <input
          type="text"
          name="schoolAddress"
          placeholder="عنوان المدرسة"
          value={settings.schoolAddress}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px", marginBottom: "10px" }}
        />

        <hr />

        <h3>👨‍💼 معلومات المدير</h3>

        <input
          type="text"
          name="managerName"
          placeholder="اسم المدير"
          value={settings.managerName}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px", marginBottom: "10px" }}
        />

        <br />

        <input
          type="text"
          name="managerPhone"
          placeholder="رقم الهاتف"
          value={settings.managerPhone}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px", marginBottom: "10px" }}
        />

        <br />

        <input
          type="email"
          name="managerEmail"
          placeholder="البريد الإلكتروني"
          value={settings.managerEmail}
          onChange={handleChange}
          style={{ width: "300px", padding: "8px", marginBottom: "10px" }}
        />

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <button
            onClick={() => {
              setSavedMessage(true);
              setTimeout(() => setSavedMessage(false), 2000);
            }}
            style={{
              padding: "10px 20px",
              backgroundColor: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            💾 حفظ الإعدادات
          </button>
        </div>

        {savedMessage && (
          <div
            style={{
              marginTop: "15px",
              textAlign: "center",
              color: "green",
              fontWeight: "bold",
            }}
          >
            ✅ تم حفظ الإعدادات بنجاح
          </div>
        )}
      </div>
    </div>
  );
}
