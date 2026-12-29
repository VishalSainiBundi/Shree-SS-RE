"use client";

import { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { axiosApiInstance, notify } from "@/helper/helper";
import { useParams, useRouter } from "next/navigation";
import PropertyNotAvailable from "@/components/web/PropertyNotAvailable";

export default function VisitForm({agent, property}) {
  const router = useRouter();
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const contactRef = useRef(null);

  const [visitDate, setVisitDate] = useState(null);

  useEffect(() => {
    try {
      const user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null");
      if (user) {
        if (nameRef.current && !nameRef.current.value) nameRef.current.value = user.name || "";
        if (emailRef.current && !emailRef.current.value) emailRef.current.value = user.email || "";
      }
    } catch {
      // Keep the fields available for manual entry if stored profile data is invalid.
    }
  }, []);

  const {property_id}= useParams()

  const propertyData= (property || []).find(
  (d)=> d._id=== property_id
  )

  // Inactive or missing properties never reach the booking form.
  if (!propertyData) {
    return <PropertyNotAvailable />;
  }

  const today = new Date();

  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 15);

  const isToday = (date) => {
    const now = new Date();

    return (
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  };

  const handleDateChange = (date) => {
    if (!date) {
      setVisitDate(null);
      return;
    }

    const hour = date.getHours();
    const minute = date.getMinutes();

    if (isToday(date)) {
      const now = new Date();

      if (date <= now) {
        notify("Please select a future time.", 1);
        setVisitDate(null);
        return;
      }
    }

    if (
      hour < 9 ||
      hour > 20 ||
      (hour === 20 && minute > 0)
    ) {
      notify(
        "Booking time is only between 9:00 AM and 8:00 PM.",
        1
      );
      setVisitDate(null);
      return;
    }

    setVisitDate(date);
  };

  const filterPassedTime = (time) => {
    const selected = new Date(time);

    const hour = selected.getHours();
    const minute = selected.getMinutes();

    if (hour < 9) return false;
    if (hour > 20) return false;
    if (hour === 20 && minute > 0) return false;

    if (visitDate && isToday(visitDate)) {
      const now = new Date();

      const compare = new Date(visitDate);
      compare.setHours(hour, minute, 0, 0);

      if (compare <= now) return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!visitDate) {
      notify("Please select visit date & time.", 1);
      return;
    }

    const contact = contactRef.current.value.trim();

    if (!/^[6-9]\d{9}$/.test(contact)) {
      notify("Please enter a valid 10-digit contact number.", 1);
      return;
    }

    const hour = visitDate.getHours();
    const minute = visitDate.getMinutes();

    if (
      hour < 9 ||
      hour > 20 ||
      (hour === 20 && minute > 0)
    ) {
      notify(
        "Booking time is only between 9:00 AM and 8:00 PM.",
        1
      );
      return;
    }

    const data = {
      name: nameRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      propertyId: propertyData._id,
      contact,
      visitDate: visitDate.toISOString(),
    };

    try {
      const response = await axiosApiInstance.post("/user/bookvisit", data);

      notify(
        response.data?.ownerNotified === false
          ? "Your visit is booked. Our team will contact you soon to confirm the property details."
          : "Your property visit is booked. Our team will contact you soon with the details.",
        0
      );
      router.push("/properties");
    } catch (error) {
      notify(
        error?.response?.data?.msg || error?.response?.data?.message || "Failed to book visit. Please try again.",
        1
      );
    }
  };

  return (
    <section className="min-h-screen bg-[#f5f7fb] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-black">
            Schedule Property Visit
          </h1>

          <p className="text-gray-700 mt-3 text-lg">
            Visit Timing:
            <b> 9:00 AM - 8:00 PM</b>
          </p>

          <p className="text-gray-500 mt-2">
            Booking available only for next
            <b> 15 days</b>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Full Name
            </label>

            <input
              ref={nameRef}
              type="text"
              required
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <input
              ref={emailRef}
              type="email"
              required
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Contact Number
            </label>

            <input
              ref={contactRef}
              type="tel"
              maxLength={10}
              required
              placeholder="Enter contact number"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Visit Date & Time
            </label>

            <DatePicker
              selected={visitDate}
              onChange={handleDateChange}
              showTimeSelect
              timeIntervals={30}
              minDate={today}
              maxDate={maxDate}
              minTime={new Date(0, 0, 0, 9, 0)}
              maxTime={new Date(0, 0, 0, 20, 0)}
              filterTime={filterPassedTime}
              dateFormat="dd MMM yyyy, h:mm aa"
              placeholderText="Select Visit Date & Time"
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black"
              onKeyDown={(e) => e.preventDefault()}
              
              required
            />

            <p className="text-xs text-gray-500 mt-2">
              ✔ Only next <b>15 days</b> available.
              <br />
              ✔ Booking time: <b>9:00 AM - 8:00 PM</b>.
              <br />
              ✔ Past time for today is disabled.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl text-lg font-semibold hover:bg-gray-900 transition"
          >
            Book Visit
          </button>
        </form>
      </div>
    </section>
  );
}




// "use client";

// import { useRef, useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { axiosApiInstance, notify } from "@/helper/helper";
// import { useParams } from "next/navigation";

// export default function VisitForm({ agent, property }) {
//   const nameRef = useRef(null);
//   const emailRef = useRef(null);
//   const contactRef = useRef(null);

// //   console.log(property)

//   const [visitDate, setVisitDate] = useState(null);

//   const { property_id } = useParams();
//   console.log(property_id,"id")

//   // Fix: property is an object with data array
//   const propertyData = property?.find((d) => d._id === property_id);
//   console.log(propertyData,"data" )

//   // Fix: agent has Agent and Property_Owner arrays
//   const PropertyAgent = agent?.Agent?.find((d) => d.name === propertyData?.agent);
//   const Owner = agent?.Property_Owner?.find((d) => d.name === propertyData?.owner);

//   console.log("Property Data:", propertyData);
//   console.log("Agent:", PropertyAgent);
//   console.log("Owner:", Owner);

//   const today = new Date();

//   const maxDate = new Date();
//   maxDate.setDate(today.getDate() + 15);

//   const isToday = (date) => {
//     const now = new Date();

//     return (
//       date.getDate() === now.getDate() &&
//       date.getMonth() === now.getMonth() &&
//       date.getFullYear() === now.getFullYear()
//     );
//   };

//   const handleDateChange = (date) => {
//     if (!date) {
//       setVisitDate(null);
//       return;
//     }

//     const hour = date.getHours();
//     const minute = date.getMinutes();

//     if (isToday(date)) {
//       const now = new Date();

//       if (date <= now) {
//         notify("Please select a future time.", 1);
//         setVisitDate(null);
//         return;
//       }
//     }

//     if (hour < 9 || hour > 20 || (hour === 20 && minute > 0)) {
//       notify("Booking time is only between 9:00 AM and 8:00 PM.", 1);
//       setVisitDate(null);
//       return;
//     }

//     setVisitDate(date);
//   };

//   const filterPassedTime = (time) => {
//     const selected = new Date(time);

//     const hour = selected.getHours();
//     const minute = selected.getMinutes();

//     if (hour < 9) return false;
//     if (hour > 20) return false;
//     if (hour === 20 && minute > 0) return false;

//     if (visitDate && isToday(visitDate)) {
//       const now = new Date();

//       const compare = new Date(visitDate);
//       compare.setHours(hour, minute, 0, 0);

//       if (compare <= now) return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Validate property data exists
//     if (!propertyData) {
//       notify("Property data not found.", 1);
//       return;
//     }

//     if (!visitDate) {
//       notify("Please select visit date & time.", 1);
//       return;
//     }

//     const name = nameRef.current.value.trim();
//     const email = emailRef.current.value.trim();
//     const contact = contactRef.current.value.trim();

//     if (!name) {
//       notify("Please enter your name.", 1);
//       return;
//     }

//     if (!email) {
//       notify("Please enter your email.", 1);
//       return;
//     }

//     if (!/^[6-9]\d{9}$/.test(contact)) {
//       notify("Please enter a valid 10-digit contact number.", 1);
//       return;
//     }

//     const hour = visitDate.getHours();
//     const minute = visitDate.getMinutes();

//     if (hour < 9 || hour > 20 || (hour === 20 && minute > 0)) {
//       notify("Booking time is only between 9:00 AM and 8:00 PM.", 1);
//       return;
//     }

//     // Prepare data for API
//     const data = {
//       name: name,
//       email: email,
//       contact: contact,
//       visitDate: visitDate.toISOString(),
//       owner_email: Owner?.email || propertyData?.ownerEmail || "",
//       agent_email: PropertyAgent?.email || "",
//       propertyName: propertyData?.name || "",
//       propertyType: propertyData?.propertyType || "",
//       location: propertyData?.location || "",
//       city: propertyData?.city || "",
//       state: propertyData?.state || "",
//       agentName: propertyData?.agent || "",
//     };

//     console.log("Sending data:", data);

//     try {
//       await axiosApiInstance.post("/user/bookvisit", data);

//       notify("Visit booked successfully! Check your email for confirmation.", 0);

//       // Reset form
//       nameRef.current.value = "";
//       emailRef.current.value = "";
//       contactRef.current.value = "";
//       setVisitDate(null);
//     } catch (error) {
//       console.error("Booking error:", error);
//       notify(error?.response?.data?.msg || "Failed to book visit.", 1);
//     }
//   };

//   return (
//     <section className="min-h-screen bg-[#f5f7fb] flex items-center justify-center px-6 py-20">
//       <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-10">
//         <div className="text-center mb-10">
//           <h1 className="text-4xl font-bold text-black">Schedule Property Visit</h1>

//           <p className="text-gray-700 mt-3 text-lg">
//             Visit Timing:
//             <b> 9:00 AM - 8:00 PM</b>
//           </p>

//           <p className="text-gray-500 mt-2">
//             Booking available only for next
//             <b> 15 days</b>.
//           </p>

//           {propertyData && (
//             <div className="mt-4 p-4 bg-blue-50 rounded-xl text-left">
//               <p className="text-sm text-gray-700">
//                 <span className="font-semibold">Property:</span> {propertyData.name}
//               </p>
//               <p className="text-sm text-gray-700">
//                 <span className="font-semibold">Location:</span> {propertyData.location}, {propertyData.city}
//               </p>
//               <p className="text-sm text-gray-700">
//                 <span className="font-semibold">Agent:</span> {propertyData.agent || "N/A"}
//               </p>
//               <p className="text-sm text-gray-700">
//                 <span className="font-semibold">Owner:</span> {propertyData.owner || "N/A"}
//               </p>
//             </div>
//           )}
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="block text-sm font-semibold mb-2">Full Name</label>

//             <input
//               ref={nameRef}
//               type="text"
//               required
//               placeholder="Enter your name"
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">Email Address</label>

//             <input
//               ref={emailRef}
//               type="email"
//               required
//               placeholder="Enter your email"
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">Contact Number</label>

//             <input
//               ref={contactRef}
//               type="tel"
//               maxLength={10}
//               required
//               placeholder="Enter contact number"
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold mb-2">Visit Date & Time</label>

//             <DatePicker
//               selected={visitDate}
//               onChange={handleDateChange}
//               showTimeSelect
//               timeIntervals={30}
//               minDate={today}
//               maxDate={maxDate}
//               minTime={new Date(0, 0, 0, 9, 0)}
//               maxTime={new Date(0, 0, 0, 20, 0)}
//               filterTime={filterPassedTime}
//               dateFormat="dd MMM yyyy, h:mm aa"
//               placeholderText="Select Visit Date & Time"
//               className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-black transition"
//               onKeyDown={(e) => e.preventDefault()}
//               required
//             />

//             <p className="text-xs text-gray-500 mt-2">
//               ✔ Only next <b>15 days</b> available.
//               <br />
//               ✔ Booking time: <b>9:00 AM - 8:00 PM</b>.
//               <br />
//               ✔ Past time for today is disabled.
//             </p>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-black text-white py-4 rounded-2xl text-lg font-semibold hover:bg-gray-900 transition hover:scale-[1.02] shadow-lg"
//           >
//             Book Visit
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }
