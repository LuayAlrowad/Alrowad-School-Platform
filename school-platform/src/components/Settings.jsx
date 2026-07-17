import { useState } from "react";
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

const loadSettings = () => {
  try {
    const saved = localStorage.getItem("settings");
    return saved
      ? { ...emptySettings, ...JSON.parse(saved) }
      : emptySettings;
  } catch {
    return emptySettings;
  }
};

export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [logo, setLogo] = useState(
    () => localStorage.getItem("schoolLogo") || ""
  );
  const [savedMessage, setSavedMessage] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((current) => ({
      ...current,
      [name]: value,
    }));

    setSavedMessage(false);
  };

  const handleLogo = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("يرجى اختيار ملف صورة فقط");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const image = String(reader.result || "");
      setLogo(image);
      localStorage.setItem("schoolLogo", image);
      setSavedMessage(false);
    };

    reader.readAsDataURL(file);
  };

  const saveSettings = () => {
    localStorage.setItem("settings", JSON.stringify(settings));
    localStorage.setItem("schoolLogo", logo);
    setSavedMessage(true);

    window.setTimeout(() => {
      setSavedMessage(false);
    }, 2000);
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

        <SettingsInput
          type="text"
          name="schoolName"
          placeholder="اسم المدرسة"
          value={settings.schoolName}
          onChange={handleChange}
        />

        <SettingsInput
          type="text"
          name="schoolPhone"
          placeholder="رقم الهاتف"
          value={settings.schoolPhone}
          onChange={handleChange}
        />

        <SettingsInput
          type="email"
          name="schoolEmail"
          placeholder="البريد الإلكتروني"
          value={settings.schoolEmail}
          onChange={handleChange}
        />

        <SettingsInput
          type="text"
          name="schoolAddress"
          placeholder="عنوان المدرسة"
          value={settings.schoolAddress}
          onChange={handleChange}
        />

        <hr />

        <h3>👨‍💼 معلومات المدير</h3>

        <SettingsInput
          type="text"
          name="managerName"
          placeholder="اسم المدير"
          value={settings.managerName}
          onChange={handleChange}
        />

        <SettingsInput
          type="text"
          name="managerPhone"
          placeholder="رقم الهاتف"
          value={settings.managerPhone}
          onChange={handleChange}
        />

        <SettingsInput
          type="email"
          name="managerEmail"
          placeholder="البريد الإلكتروني"
          value={settings.managerEmail}
          onChange={handleChange}
        />

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <button
            onClick={saveSettings}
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

function SettingsInput({
  type,
  name,
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}
