"use client";

// import { useRef } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { axiosApiInstance, notify, ValidateIdProof } from "@/helper/helper";

"use client";

import { Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { axiosApiInstance, notify, ValidateIdProof } from "@/helper/helper";

function RegisterContent() {
const route= useRouter()
  const params = useSearchParams();
  const type = params.get("type");

  // REFS
  const nameRef = useRef(null);
  const stateRef = useRef(null);
  const locationRef = useRef(null);
  const numberRef = useRef(null);
  const emailRef = useRef(null);
  const genderRef = useRef(null);
  const dobRef = useRef(null);
  const idProofRef = useRef(null);
  const addressRef = useRef(null);
  const passwordRef = useRef(null);
  const cPasswordRef = useRef(null);
  const professionRef = useRef(null);
  const experienceRef = useRef(null);
  const imageRef = useRef(null);
  const idProofTypeRef= useRef(null)

  // SUBMIT
 const handleSubmit = async (e) => {
  e.preventDefault();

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

  // Password Validation
  if (
    passwordRef.current?.value !==
    cPasswordRef.current?.value
  ) {
    notify("Passwords do not match",1);
    return;
  }

  // ID Proof Validation
  if (
    type === "Agent" ||
    type === "Admin" ||
    type === "Property Owner"
  ) {
    const proofType = idProofTypeRef.current?.value;
    const proofNumber = idProofRef.current?.value;

    const isValid = ValidateIdProof(
      proofType,
      proofNumber
    );

    if (!isValid) {
      notify(`Invalid ${proofType} Number`,1);
      return;
    }
  }



  let userData = {};

  if (type === "Client") {
    userData = {
      name: nameRef.current?.value,
      email: emailRef.current?.value,
      password: passwordRef.current?.value,
      c_password: cPasswordRef.current?.value,
      type,
    };
  }

  else if (type === "Agent" || type === "Admin") {
    userData = {
      name: nameRef.current?.value,
      state: stateRef.current?.value,
      location: locationRef.current?.value,
      email: emailRef.current?.value,
      password: passwordRef.current?.value,
      c_password: cPasswordRef.current?.value,
      number: numberRef.current?.value,
      gender: genderRef.current?.value,
      dob: dobRef.current?.value,
      id_proof: idProofRef.current?.value,
      id_proofType: idProofTypeRef.current?.value,
      address: addressRef.current?.value,
      image: imageRef.current?.value,
      profession: professionRef.current?.value,
      experience: experienceRef.current?.value,
      type,
    };
  }

  else if (type === "Property Owner") {
    userData = {
      name: nameRef.current?.value,
      email: emailRef.current?.value,
      password: passwordRef.current?.value,
      c_password: cPasswordRef.current?.value,
      number: numberRef.current?.value,
      gender: genderRef.current?.value,
      dob: dobRef.current?.value,
      id_proof: idProofRef.current?.value,
      id_proofType: idProofTypeRef.current?.value,
      address: addressRef.current?.value,
      image: imageRef.current?.value,
      state: stateRef.current?.value,
      location: locationRef.current?.value,
      type,
    };
  }

  const dob = dobRef.current?.value || 19

  // console.log("User Data:", userData);
  if (dob && getAge(dob) < 18) {
      return notify("Minimum age is 18 years",1);
    }

  try {
    const response = await axiosApiInstance.post(
      "user/register",
      userData
    );

    // notify(response.data.message);
    notify("Register user successfuly",0)
    if (response.data.flag === 0) {
      route.push(`/auth/register/otp_verify/${emailRef.current.value}`);
    }
  } catch (error) {
    console.error("Register Error:", error);
    notify(
      error.response?.data?.message || "Unable to register. Please try again.",
      1
    );
  }
};
  return (

    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-3 sm:px-6 lg:px-8 py-6 sm:py-12 relative">
  
  <Link href="/">
  <button
    className="
      absolute
      top-5
      left-5
      sm:top-5
      sm:left-5
      flex items-center gap-2
      px-4 py-2
      text-sm sm:text-base
      bg-black/80
      backdrop-blur-md
      text-white
      rounded-xl
      shadow-lg
      border border-white/10
      hover:bg-red-500
      transition-all duration-300
    "
  >
    Back
  </button>
</Link>

  <div className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10">

    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black">
      Register
    </h1>

    <p className="text-cyan-400 mt-2 sm:mt-3 text-lg sm:text-xl font-bold">
      {type}
    </p>

    <form
      onSubmit={handleSubmit}
      className="mt-6 sm:mt-10 space-y-5 sm:space-y-6"
    >

      {/* NAME */}
      <div>
        <label className="block mb-2 text-sm sm:text-base">
          Full Name
        </label>

        <input
          ref={nameRef}
          type="text"
          required
          placeholder="Vishal Saini"
          className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
        />
      </div>

      {/* EMAIL */}
      <div>
        <label className="block mb-2 text-sm sm:text-base">
          Email
        </label>

        <input
          ref={emailRef}
          type="email"
          required
          placeholder="example@gmail.com"
          className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
        />
      </div>

      {/* CLIENT UI */}
      {type === "Client" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2">
              Password
            </label>

            <input
              ref={passwordRef}
              type="password"
              required
              className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2">
              Confirm Password
            </label>

            <input
              ref={cPasswordRef}
              type="password"
              required
              className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
            />
          </div>

        </div>
      )}

      {/* AGENT / ADMIN */}
      {(type === "Agent" || type === "Admin") && (
        <>

          <div>
            <label className="block mb-2">
              Phone Number
            </label>

            <input
              ref={numberRef}
              type="tel"
              required
              className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">
                Gender
              </label>

              <select
                ref={genderRef}
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">
                DOB
              </label>

              <input
                ref={dobRef}
                type="date"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
              />
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">
                Profession
              </label>

              <input
                ref={professionRef}
                type="text"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2">
                Experience
              </label>

              <input
                ref={experienceRef}
                type="number"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
  <div>
    <label className="block mb-2">
      ID Proof Type
    </label>

    <select
      ref={idProofTypeRef}
      required
      className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
    >
      <option value="">Select ID Proof</option>
      <option value="Aadhaar">Aadhaar Card</option>
      <option value="Pan">PAN Card</option>
      <option value="Voter">Voter ID</option>
    
    </select>
  </div>

  <div>
    <label className="block mb-2">
      ID Proof Number
    </label>

    <input
      ref={idProofRef}
      
      type="text"
      required
      placeholder="Enter ID Number"
      className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
    />
  </div>
</div>
          

          {/* State & Location Responsive */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">
                State
              </label>

              <input
                ref={stateRef}
                type="text"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2">
                Location
              </label>

              <input
                ref={locationRef}
                type="text"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

          </div>

          <div>
            <label className="block mb-2">
              Address
            </label>

            <textarea
              ref={addressRef}
              rows={4}
              required
              className="w-full p-4 sm:p-5 rounded-xl bg-white/5 border border-white/10 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2">
              Profile Image
            </label>

            <input
              ref={imageRef}
              type="text"
              required
              className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">
                Password
              </label>

              <input
                ref={passwordRef}
                type="password"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2">
                Confirm Password
              </label>

              <input
                ref={cPasswordRef}
                type="password"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

          </div>

        </>
      )}

      {(type === "Property Owner" ) && (
        <>

          <div>
            <label className="block mb-2">
              Phone Number
            </label>

            <input
              ref={numberRef}
              type="tel"
              required
              className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">
                Gender
              </label>

              <select
                ref={genderRef}
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">
                DOB
              </label>

              <input
                ref={dobRef}
                type="date"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
              />
            </div>

          </div>

          

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
  <div>
    <label className="block mb-2">
      ID Proof Type
    </label>

    <select
      ref={idProofTypeRef}
      required
      className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-[#0f172a] border border-white/10 outline-none"
    >
      <option value="">Select ID Proof</option>
      <option value="Aadhaar">Aadhaar Card</option>
      <option value="Pan">PAN Card</option>
      <option value="Voter">Voter ID</option>
    
    </select>
  </div>

  <div>
    <label className="block mb-2">
      ID Proof Number
    </label>

    <input
      ref={idProofRef}
      
      type="text"
      required
      placeholder="Enter ID Number"
      className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
    />
  </div>
</div>
          

          {/* State & Location Responsive */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">
                State
              </label>

              <input
                ref={stateRef}
                type="text"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2">
                Location
              </label>

              <input
                ref={locationRef}
                type="text"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

          </div>

          <div>
            <label className="block mb-2">
              Address
            </label>

            <textarea
              ref={addressRef}
              rows={4}
              required
              className="w-full p-4 sm:p-5 rounded-xl bg-white/5 border border-white/10 outline-none"
            />
          </div>

          
            

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">
                Password
              </label>

              <input
                ref={passwordRef}
                type="password"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2">
                Confirm Password
              </label>

              <input
                ref={cPasswordRef}
                type="password"
                required
                className="w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white/5 border border-white/10 outline-none"
              />
            </div>

          </div>

        </>
      )}

      <button
        type="submit"
        className="w-full h-12 sm:h-14 rounded-xl bg-cyan-400 text-black font-bold text-sm sm:text-base hover:bg-cyan-300 transition"
      >
        Create Account
      </button>

    </form>
  </div>
</div>
  );
}


export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">
      Loading...
    </div>}>
      <RegisterContent />
    </Suspense>
  );
}
