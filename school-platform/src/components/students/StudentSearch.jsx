export default function StudentSearch({
  search,
  setSearch,
}) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "18px",
        marginBottom: "25px",
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <input
        type="text"
        placeholder="🔍 البحث باسم الطالبة أو الرقم الامتحاني أو المرحلة..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "12px",
          border: "1px solid #ddd",
          outline: "none",
          fontSize: "16px",
        }}
      />
    </div>
  );
}