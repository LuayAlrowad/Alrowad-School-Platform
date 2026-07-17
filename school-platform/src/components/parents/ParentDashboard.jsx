import React from "react";

export default function ParentDashboard({ stats = {}, onNewRequest }) {
  const cards = [
    {
      title: "إجمالي الطلبات",
      value: stats.total || 0,
      color: "#7c3aed",
      icon: "📩",
    },
    {
      title: "طلبات جديدة",
      value: stats.new || 0,
      color: "#ef4444",
      icon: "🆕",
    },
    {
      title: "قيد المتابعة",
      value: stats.following || 0,
      color: "#f59e0b",
      icon: "⏳",
    },
    {
      title: "تم الرد",
      value: stats.replied || 0,
      color: "#10b981",
      icon: "✅",
    },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            👨‍👩‍👧 مركز أولياء الأمور
          </h1>

          <p style={styles.subTitle}>
            ثانوية الرواد الأهلية للبنات
          </p>
        </div>

        <button
          style={styles.button}
          onClick={onNewRequest}
        >
          ➕ طلب جديد
        </button>
      </div>

      <div style={styles.grid}>
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              ...styles.card,
              borderTop: `5px solid ${card.color}`,
            }}
          >
            <div style={styles.icon}>
              {card.icon}
            </div>

            <div style={styles.value}>
              {card.value}
            </div>

            <div style={styles.label}>
              {card.title}
            </div>
          </div>
        ))}
      </div>

      <div style={styles.activity}>
        <h2 style={styles.activityTitle}>
          🔴 آخر النشاطات
        </h2>

        <ul style={styles.list}>
          <li>تم إضافة طلب جديد</li>
          <li>تم الرد على أحد أولياء الأمور</li>
          <li>تم تحويل طلب إلى الإدارة</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {

container:{
padding:25
},

header:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
marginBottom:25,
background:"linear-gradient(135deg,#5b21b6,#7e22ce,#ec4899)",
padding:25,
borderRadius:18,
color:"#fff"
},

title:{
margin:0,
fontSize:30
},

subTitle:{
marginTop:8,
opacity:.9
},

button:{
background:"#fff",
color:"#5b21b6",
border:"none",
padding:"12px 22px",
borderRadius:12,
cursor:"pointer",
fontWeight:"bold",
fontSize:16
},

grid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
gap:20
},

card:{
background:"#fff",
borderRadius:16,
padding:22,
boxShadow:"0 8px 20px rgba(0,0,0,.08)",
textAlign:"center"
},

icon:{
fontSize:40
},

value:{
fontSize:34,
fontWeight:"bold",
marginTop:12,
color:"#1f2937"
},

label:{
marginTop:10,
color:"#64748b",
fontWeight:"bold"
},

activity:{
marginTop:30,
background:"#fff",
padding:20,
borderRadius:16,
boxShadow:"0 8px 20px rgba(0,0,0,.08)"
},

activityTitle:{
marginTop:0,
color:"#7c3aed"
},

list:{
lineHeight:2,
paddingRight:20
}

};