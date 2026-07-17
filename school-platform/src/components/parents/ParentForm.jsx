import React from "react";

export default function ParentForm({
  form,
  handleChange,
  handleSubmit,
}) {

  const inputStyle={
    padding:"12px",
    border:"1px solid #d1d5db",
    borderRadius:"10px",
    width:"100%",
    fontSize:"15px",
    boxSizing:"border-box"
  };

  return(

<div
style={{
background:"#fff",
padding:"22px",
borderRadius:"18px",
boxShadow:"0 8px 20px rgba(0,0,0,.08)",
marginBottom:"20px"
}}
>

<h2
style={{
marginTop:0,
color:"#5b21b6"
}}
>
➕ إضافة طلب جديد
</h2>

<form onSubmit={handleSubmit}>

<div
style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
gap:"15px"
}}
>

<input
name="parentName"
placeholder="اسم ولي الأمر"
value={form.parentName}
onChange={handleChange}
style={inputStyle}
/>

<input
name="studentName"
placeholder="اسم الطالبة"
value={form.studentName}
onChange={handleChange}
style={inputStyle}
/>

<input
name="grade"
placeholder="الصف"
value={form.grade}
onChange={handleChange}
style={inputStyle}
/>

<input
name="phone"
placeholder="رقم الهاتف"
value={form.phone}
onChange={handleChange}
style={inputStyle}
/>

<select
name="type"
value={form.type}
onChange={handleChange}
style={inputStyle}
>

<option>استفسار</option>
<option>شكوى</option>
<option>اقتراح</option>
<option>طلب مقابلة</option>
<option>ملاحظة</option>

</select>

<select
name="priority"
value={form.priority}
onChange={handleChange}
style={inputStyle}
>

<option>عادي</option>
<option>مهم</option>
<option>عاجل</option>

</select>

<select
name="department"
value={form.department}
onChange={handleChange}
style={inputStyle}
>

<option>الإدارة</option>
<option>الحسابات</option>
<option>الامتحانات</option>
<option>النقل</option>
<option>شؤون الطالبات</option>

</select>

<input
name="follower"
placeholder="الموظف المسؤول"
value={form.follower}
onChange={handleChange}
style={inputStyle}
/>

</div>

<textarea

name="details"

placeholder="تفاصيل الطلب"

rows="4"

value={form.details}

onChange={handleChange}

style={{
...inputStyle,
marginTop:"15px",
resize:"vertical"
}}

/>

<textarea

name="schoolReply"

placeholder="رد المدرسة"

rows="3"

value={form.schoolReply}

onChange={handleChange}

style={{
...inputStyle,
marginTop:"15px",
resize:"vertical"
}}

/>

<textarea

name="internalNotes"

placeholder="ملاحظات الإدارة"

rows="3"

value={form.internalNotes}

onChange={handleChange}

style={{
...inputStyle,
marginTop:"15px",
resize:"vertical"
}}

/>

<button

type="submit"

style={{

marginTop:"18px",

background:
"linear-gradient(135deg,#5b21b6,#7e22ce)",

color:"#fff",

border:"none",

padding:"13px 30px",

borderRadius:"12px",

fontWeight:"bold",

fontSize:"16px",

cursor:"pointer"

}}

>

💾 حفظ الطلب

</button>

</form>

</div>

  );

}