// "use client";

// import { useRef, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { axiosApiInstance } from "@/helper/helper";

// const EditForm = ({ agent }) => {
//   const { id } = useParams();

//   const maindata = agent?.find((d) => d._id === id);
//   const router = useRouter();

//   const [loading, setLoading] = useState(false);


//   // Create refs for all fields
//   const nameRef = useRef(null);
//   const emailRef = useRef(null);
//   const numberRef = useRef(null);
//   const professionRef = useRef(null);
//   const exprinceRef = useRef(null);
//   const genderRef = useRef(null);
//   const dobRef = useRef(null);
//   const stateRef = useRef(null);
//   const locationRef = useRef(null);
//   const imageRef = useRef(null);
//   const addressRef = useRef(null);
//   const typeRef = useRef(null);
//   const idProofRef = useRef(null);
//   const idProofTypeRef = useRef(null);

//   const getAge = (dob) => {
//     const birthDate = new Date(dob);
//     const today = new Date();

//     let age = today.getFullYear() - birthDate.getFullYear();

//     const monthDiff = today.getMonth() - birthDate.getMonth();

//     if (
//       monthDiff < 0 ||
//       (monthDiff === 0 && today.getDate() < birthDate.getDate())
//     ) {
//       age--;
//     }

//     return age;
//   };

//   const updateUser = async (e) => {
//     e.preventDefault();

//     // Get values from refs - IMPORTANT: use .value for input elements
//     const name = nameRef.current?.value || "";
//     const email = emailRef.current?.value || "";
//     const number = numberRef.current?.value || "";
//     const profession = professionRef.current?.value || "";
//     const exprince = exprinceRef.current?.value || "";
//     const gender = genderRef.current?.value || "";
//     const dob = dobRef.current?.value || "";
//     const state = stateRef.current?.value || "";
//     const location = locationRef.current?.value || "";
//     const image = imageRef.current?.value || "";
//     const address = addressRef.current?.value || "";
//     const type = typeRef.current?.value || "";
//     const id_proof = idProofRef.current?.value || "";
//     const id_proofType = idProofTypeRef.current?.value || "";

//     // Validation
//     if (!name.trim()) return notify("Name is required");
//     if (!email.trim()) return notify("Email is required");
//     if (!number.trim()) return notify("Mobile Number is required");
//     if (number.length !== 10)
//       return notify("Mobile Number must be 10 digits");
//     if (dob && getAge(dob) < 18)
//       return notify("Minimum age is 18 years");

//     try {
//       setLoading(true);

//       // Create FormData object
//       const formData = new FormData();
      
//     if(maindata.type==="Admin" || "Agent" || "Property Owner"){

//       formData.append("name", name);
//       formData.append("email", email);
//       formData.append("number", number);
//       formData.append("gender", gender);
//       formData.append("dob", dob);
//       formData.append("state", state);
//       formData.append("location", location);
//       formData.append("address", address);
//       formData.append("profession", profession);
//       formData.append("experience", exprince);
//       formData.append("image", image);
//       formData.append("type", type);
//       formData.append("id_proof", id_proof);
//       formData.append("id_proofType", id_proofType);
//     }

// else if(maindata.type==="Client"){
//    formData.append("name", name);
//       formData.append("email", email);
// }

//       // Remove empty fields from FormData
//       for (let [key, value] of formData.entries()) {
//         if (value === "" || value === null || value === undefined) {
//           formData.delete(key);
//         }
//       }

//       // Send FormData
//       const res = await axiosApiInstance.post(
//         `/user/edituser/${id}`,
//         formData,
//         {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//         }
//       );

//       if (res.data.flag === 0 || res.data.success) {
//         notify("Profile Updated Successfully");
//         router.refresh();
//       } else {
//         notify(res.data.message || "Update Failed");
//       }
//     } catch (error) {
//       console.log(error);
//       notify(error?.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-yellow-50 py-10 px-4">
//       <div className="max-w-7xl mx-auto">
//         <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden">
//           {/* Header */}
//           <div className="bg-black text-white p-8 md:p-12">
//             <h1 className="text-4xl md:text-5xl font-black">
//               SHREE SS REAL ESTATE
//             </h1>
//             <p className="text-gray-300 mt-3 text-lg">
//               Edit Professional Profile
//             </p>
//           </div>

//           <div className="grid lg:grid-cols-[350px_1fr]">
//             {/* Left Profile */}
//             <div className="bg-gradient-to-b from-black to-gray-900 text-white p-8">
//               <div className="flex flex-col items-center">
//                 <img
//                   src={maindata?.image || "/user.png"}
//                   alt="profile"
//                   className="w-44 h-44 rounded-full object-cover border-4 border-yellow-400"
//                 />
//                 <h2 className="text-3xl font-bold mt-6">{maindata?.name}</h2>
//                 <p className="text-yellow-400 mt-2">
//                   Property {maindata?.type}
//                 </p>
//               </div>

//               <div className="mt-10 space-y-4">
//                 <div className="bg-white/10 p-4 rounded-2xl">
//                   <p className="text-gray-400 text-sm">Email</p>
//                   <h4>{maindata?.email}</h4>
//                 </div>
//                 <div className="bg-white/10 p-4 rounded-2xl">
//                   <p className="text-gray-400 text-sm">Contact</p>
//                   <h4>{maindata?.number}</h4>
//                 </div>
//                 <div className="bg-white/10 p-4 rounded-2xl">
//                   <p className="text-gray-400 text-sm">Location</p>
//                   <h4>
//                     {maindata?.location}, {maindata?.state}
//                   </h4>
//                 </div>
//               </div>
//             </div>

//             {/* Right Form */}
//             <form onSubmit={updateUser} className="p-8 md:p-12">
//               <h2 className="text-4xl font-black mb-10">Edit Details</h2>

//               <div className="grid md:grid-cols-2 gap-6">
//                 {/* Name */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Full Name
//                   </label>
//                   <input
//                     ref={nameRef}
//                     type="text"
//                     defaultValue={maindata?.name || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Email Address
//                   </label>
//                   <input
//                     ref={emailRef}
//                     type="email"
//                     defaultValue={maindata?.email || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Mobile */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Mobile Number
//                   </label>
//                   <input
//                     ref={numberRef}
//                     type="text"
//                     defaultValue={maindata?.number || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Profession */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Profession
//                   </label>
//                   <input
//                     ref={professionRef}
//                     type="text"
//                     defaultValue={maindata?.profession || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Experience */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Experience
//                   </label>
//                   <input
//                     ref={exprinceRef}
//                     type="text"
//                     defaultValue={maindata?.exprince || maindata?.experience || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Gender */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Gender
//                   </label>
//                   <select
//                     ref={genderRef}
//                     defaultValue={maindata?.gender || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   >
//                     <option value="">Select Gender</option>
//                     <option value="Male">Male</option>
//                     <option value="Female">Female</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>

//                 {/* DOB */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Date of Birth
//                   </label>
//                   <input
//                     ref={dobRef}
//                     type="date"
//                     defaultValue={maindata?.dob ? new Date(maindata.dob).toISOString().split("T")[0] : ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* State */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     State
//                   </label>
//                   <input
//                     ref={stateRef}
//                     type="text"
//                     defaultValue={maindata?.state || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Location */}
//                 <div>
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Location
//                   </label>
//                   <input
//                     ref={locationRef}
//                     type="text"
//                     defaultValue={maindata?.location || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Image */}
//                 <div className="md:col-span-2">
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Profile Image URL
//                   </label>
//                   <input
//                     ref={imageRef}
//                     type="text"
//                     defaultValue={maindata?.image || ""}
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Address */}
//                 <div className="md:col-span-2">
//                   <label className="block mb-2 font-semibold text-gray-700">
//                     Address
//                   </label>
//                   <textarea
//                     ref={addressRef}
//                     defaultValue={maindata?.address || ""}
//                     rows="4"
//                     className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 resize-none focus:border-black outline-none"
//                   />
//                 </div>

//                 {/* Hidden fields */}
//                 <input type="hidden" ref={typeRef} defaultValue={maindata?.type || ""} />
//                 <input type="hidden" ref={idProofRef} defaultValue={maindata?.id_proof || ""} />
//                 <input type="hidden" ref={idProofTypeRef} defaultValue={maindata?.id_proofType || ""} />

//                 {/* Button */}
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="md:col-span-2 bg-black text-white py-5 rounded-2xl font-bold text-lg hover:bg-yellow-400 hover:text-black transition-all disabled:opacity-50"
//                 >
//                   {loading ? "Updating..." : "Update Profile"}
//                 </button>
//               </div>

//               <div className="text-center mt-10 text-gray-500">
//                 © 2026 SHREE SS REAL ESTATE
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default EditForm;



"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { axiosApiInstance, notify } from "@/helper/helper";

export default function EditForm({ agent }) {
  const { id } = useParams();
  const router = useRouter();

  const maindata = agent?.find((item) => item._id === id);

  if (!maindata) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        User Not Found
      </div>
    );
  }

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: maindata?.name || "",
    email: maindata?.email || "",
    number: maindata?.number || "",
    profession: maindata?.profession || "",
    experience: maindata?.experience || maindata?.exprince || "",
    gender: maindata?.gender || "",
    dob: maindata?.dob
      ? new Date(maindata.dob).toISOString().split("T")[0]
      : "",
    state: maindata?.state || "",
    location: maindata?.location || "",
    image: maindata?.image || "",
    address: maindata?.address || "",
    type: maindata?.type || "",
    id_proof: maindata?.id_proof || "",
    id_proofType: maindata?.id_proofType || "",
  });

  const inputStyle =
    "w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/10";

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const getAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  const updateUser = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      return notify("Name is required",1);
    }

    if (!form.email.trim()) {
      return notify("Email is required",1);
    }

    if (!/^[0-9]{10}$/.test(form.number)) {
      return notify("Enter valid 10 digit mobile number",1);
    }

    if (form.dob && getAge(form.dob) < 18) {
      return notify("Minimum age is 18 years",1);
    }

    try {
      setLoading(true);

      const formData = new FormData();

      const appendIfExists = (key, value) => {
        if (value !== "" && value !== null && value !== undefined) {
          formData.append(key, value);
        }
      };

      const professionalUsers = [
        "Admin",
        "Agent",
        "Property Owner",
      ];

      if (professionalUsers.includes(maindata?.type)) {
        appendIfExists("name", form.name);
        appendIfExists("email", form.email);
        appendIfExists("number", form.number);
        appendIfExists("gender", form.gender);
        appendIfExists("dob", form.dob);
        appendIfExists("state", form.state);
        appendIfExists("location", form.location);
        appendIfExists("address", form.address);
        appendIfExists("profession", form.profession);
        appendIfExists("experience", form.experience);
        appendIfExists("image", form.image);
        appendIfExists("type", form.type);
        appendIfExists("id_proof", form.id_proof);
        appendIfExists("id_proofType", form.id_proofType);
      } else {
        appendIfExists("name", form.name);
        appendIfExists("email", form.email);
      }

      const res = await axiosApiInstance.post(
        `/user/edituser/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success || res.data.flag === 0) {
        notify("Profile Updated Successfully");
        router.refresh();
      } else {
        notify(res.data.message || "Update Failed");
      }
    } catch (error) {
      console.log(error);
      notify(
        error?.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-yellow-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">

          {/* Header */}
          <div className="bg-black px-8 py-10 text-white">
            <h1 className="text-3xl md:text-5xl font-black">
              SHREE SS REAL ESTATE
            </h1>

            <p className="mt-2 text-gray-300">
              Edit Professional Profile
            </p>
          </div>

          <div className="grid lg:grid-cols-[320px_1fr]">

            {/* Sidebar */}
            <div className="bg-gradient-to-b from-black to-gray-900 p-8 text-white">

              <div className="flex flex-col items-center">
                <img
                  src={form.image || "/user.png"}
                  alt="profile"
                  className="h-40 w-40 rounded-full border-4 border-yellow-400 object-cover shadow-xl"
                />

                <h2 className="mt-5 text-2xl font-bold">
                  {form.name}
                </h2>

                <span className="mt-3 rounded-full bg-yellow-400 px-4 py-2 font-semibold text-black">
                  {form.type}
                </span>
              </div>

              <div className="mt-8 space-y-4">
                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-sm text-gray-400">
                    Email
                  </p>
                  <h4>{form.email}</h4>
                </div>

                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-sm text-gray-400">
                    Contact
                  </p>
                  <h4>{form.number}</h4>
                </div>

                <div className="rounded-xl bg-white/10 p-4">
                  <p className="text-sm text-gray-400">
                    Location
                  </p>
                  <h4>
                    {form.location}, {form.state}
                  </h4>
                </div>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={updateUser}
              className="p-6 md:p-10"
            >
              <div className="mb-8">
                <h2 className="text-3xl font-bold">
                  Edit Details
                </h2>

                <p className="text-gray-500">
                  Update profile information
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className={inputStyle}
                />

                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className={inputStyle}
                />

                <input
                  name="number"
                  value={form.number}
                  onChange={handleChange}
                  placeholder="Mobile Number"
                  className={inputStyle}
                />
<input
  name="profession"
  value={form.profession}
  onChange={handleChange}
  placeholder="Profession"
  className={`${
    maindata.type === "Property Owner" ||
    maindata.type === "Client"
      ? "hidden"
      : "block"
  } ${inputStyle}`}
/>

<input
  name="experience"
  value={form.experience}
  onChange={handleChange}
  placeholder="Experience"
  className={`${
    maindata.type === "Property Owner" ||
    maindata.type === "Client"
      ? "hidden"
      : "block"
  } ${inputStyle}`}
/>          <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">
                    Select Gender
                  </option>
                  <option value="Male">
                    Male
                  </option>
                  <option value="Female">
                    Female
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>

                {/* <input
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                  className={inputStyle}
                /> */}

                <input
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State"
                  className={inputStyle}
                />

                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Location"
                  className={inputStyle}
                />

                <label className="grid gap-3 text-sm font-medium text-gray-700">
                  Profile Image
                  {form.image && <img src={form.image} alt="Current profile" className="h-28 w-28 rounded-full border object-cover" />}
                  <input type="file" accept="image/*" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => setForm((prev) => ({ ...prev, image: String(reader.result || "") }));
                    reader.readAsDataURL(file);
                  }} className={inputStyle} />
                </label>

                <textarea
                  rows={4}
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className={`${inputStyle} md:col-span-2 resize-none`}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="md:col-span-2 rounded-xl bg-black py-4 font-semibold text-white transition hover:bg-yellow-400 hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      Updating...
                    </div>
                  ) : (
                    "Update Profile"
                  )}
                </button>
              </div>

              <div className="mt-8 text-center text-sm text-gray-400">
                © 2026 SHREE SS REAL ESTATE
              </div>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}