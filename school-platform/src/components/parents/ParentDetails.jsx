import React from "react";
import ParentTimeline from "./ParentTimeline";

export default function ParentDetails({ request }) {

  if (!request) return null;

  return (

<div
style={{
background:"#fff",
padding:"25px",
borderRadius:"18px",
boxShadow:"0 8px 20px rgba(0,0,0,.08)"
}}
>

<h2
style={{
marginTop:0,
color:"#5b21b6"
}}
>
📋 تفاصيل الطلب
</h2>

<div
style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
gap:"15px",
marginBottom:"20px"
}}
>

<div><b>👨 ولي الأمر:</b> {request.parentName}</div>

<div><b>👧 الطالبة:</b> {request.studentName}</div>

<div><b>🏫 الصف:</b> {request.grade}</div>

<div><b>📱 الهاتف:</b> {request.phone}</div>

<div><b>📂 النوع:</b> {request.type}</div>

<div><b>🏢 القسم:</b> {request.department}</div>

<div><b>👤 الموظف:</b> {request.follower}</div>

<div><b>📅 التاريخ:</b> {request.date}</div>

<div><b>⚡ الأولوية:</b> {request.priority}</div>

<div><b>📌 الحالة:</b> {request.status}</div>

</div>

<div
style={{
background:"#f8fafc",
padding:"18px",
borderRadius:"12px",
marginBottom:"20px"
}}
>
<h3>📝 تفاصيل الطلب</h3>

<p>{request.details}</p>

</div>

<div
style={{
background:"#ecfeff",
padding:"18px",
borderRadius:"12px",
marginBottom:"20px"
}}
>

<h3>💬 رد المدرسة</h3>

<p>{request.schoolReply || "لا يوجد رد"}</p>

</div>

<div
style={{
background:"#fff7ed",
padding:"18px",
borderRadius:"12px",
marginBottom:"20px"
}}
>

<h3>🔒 ملاحظات الإدارة</h3>

<p>{request.internalNotes || "لا توجد ملاحظات"}</p>

</div>

<ParentTimeline timeline={request.timeline || []} />

</div>

  );

}