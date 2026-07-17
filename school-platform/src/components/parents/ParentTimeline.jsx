import React from "react";

export default function ParentTimeline({ timeline = [] }) {

  if (timeline.length === 0) {
    return (
      <div
        style={{
          background:"#fff",
          padding:"20px",
          borderRadius:"16px",
          boxShadow:"0 8px 20px rgba(0,0,0,.08)"
        }}
      >
        لا يوجد سجل متابعة
      </div>
    );
  }

  return (

<div
style={{
background:"#fff",
padding:"20px",
borderRadius:"18px",
boxShadow:"0 8px 20px rgba(0,0,0,.08)"
}}
>

<h3
style={{
marginTop:0,
color:"#5b21b6"
}}
>
🕒 سجل متابعة الطلب
</h3>

<div
style={{
borderRight:"4px solid #7e22ce",
paddingRight:"18px"
}}
>

{timeline.map((item,index)=>(

<div

key={index}

style={{
position:"relative",
marginBottom:"25px"
}}

>

<div

style={{

position:"absolute",

right:"-27px",

top:"4px",

width:"14px",

height:"14px",

borderRadius:"50%",

background:"#7e22ce"

}}

/>

<div
style={{
fontWeight:"bold",
color:"#111827"
}}
>
{item.title}
</div>

<div
style={{
marginTop:"4px",
color:"#6b7280"
}}
>
{item.date}
</div>

{item.user && (

<div
style={{
marginTop:"6px",
fontSize:"14px",
color:"#374151"
}}
>

👤 {item.user}

</div>

)}

</div>

))}

</div>

</div>

  );

}