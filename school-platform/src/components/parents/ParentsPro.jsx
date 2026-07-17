import { useEffect, useMemo, useState } from "react";

import ParentDashboard from "./ParentDashboard";
import ParentFilters from "./ParentFilters";
import ParentCards from "./ParentCards";
import ParentForm from "./ParentForm";
import ParentDetails from "./ParentDetails";

const emptyForm = {
  parentName: "",
  studentName: "",
  grade: "",
  phone: "",
  type: "استفسار",
  priority: "عادي",
  department: "الإدارة",
  details: "",
  schoolReply: "",
  internalNotes: "",
  follower: "",
  status: "جديد",
};

export default function ParentsPro() {

  const [requests, setRequests] = useState([]);

  const [form, setForm] = useState(emptyForm);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");

  const [type, setType] = useState("");

  const [selectedRequest, setSelectedRequest] = useState(null);

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("parentRequests")) || [];

    setRequests(data);

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "parentRequests",
      JSON.stringify(requests)
    );

  }, [requests]);

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !form.parentName.trim() ||
      !form.details.trim()
    )
      return;

    const request = {

      ...form,

      id: Date.now(),

      date: new Date().toLocaleDateString("ar-IQ"),

      timeline: [

        {

          title: "تم إنشاء الطلب",

          date: new Date().toLocaleString("ar-IQ"),

          user: form.follower || "الإدارة",

        },

      ],

    };

    setRequests([request, ...requests]);

    setForm(emptyForm);

    setShowForm(false);

  };
    const updateStatus = (id, newStatus) => {

    setRequests(

      requests.map((item) => {

        if (item.id !== id) return item;

        return {

          ...item,

          status: newStatus,

          timeline: [

            ...(item.timeline || []),

            {

              title: `تم تغيير الحالة إلى ${newStatus}`,

              date: new Date().toLocaleString("ar-IQ"),

              user: "الإدارة",

            },

          ],

        };

      })

    );

  };

  const deleteRequest = (id) => {

    if (!window.confirm("هل تريد حذف الطلب؟")) return;

    setRequests(

      requests.filter((item) => item.id !== id)

    );

    if (

      selectedRequest &&

      selectedRequest.id === id

    ) {

      setSelectedRequest(null);

    }

  };

  const filteredRequests = useMemo(() => {

    return requests.filter((item) => {

      const matchSearch =

        !search ||

        [

          item.parentName,

          item.studentName,

          item.phone,

          item.details,

          item.grade,

        ]

          .join(" ")

          .toLowerCase()

          .includes(search.toLowerCase());

      const matchStatus =

        !status ||

        item.status === status;

      const matchType =

        !type ||

        item.type === type;

      return (

        matchSearch &&

        matchStatus &&

        matchType

      );

    });

  }, [

    requests,

    search,

    status,

    type,

  ]);

  const stats = useMemo(() => {

    return {

      total: requests.length,

      new:

        requests.filter(

          (x) => x.status === "جديد"

        ).length,

      following:

        requests.filter(

          (x) =>

            x.status === "قيد المتابعة"

        ).length,

      replied:

        requests.filter(

          (x) => x.status === "تم الرد"

        ).length,

    };

  }, [requests]);
    return (
    <div
      style={{
        padding: "25px",
        direction: "rtl",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <ParentDashboard
        stats={stats}
        onNewRequest={() => setShowForm(!showForm)}
      />

      {showForm && (
        <ParentForm
          form={form}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      )}

      <ParentFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        type={type}
        setType={setType}
      />

      <ParentCards
        requests={filteredRequests}
        onDelete={deleteRequest}
        onStatusChange={updateStatus}
        onSelect={(item) => setSelectedRequest(item)}
      />

      {selectedRequest && (
        <div style={{ marginTop: "25px" }}>
          <ParentDetails
            request={selectedRequest}
          />
        </div>
      )}
    </div>
  );

}
