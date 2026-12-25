"use client";
import {axiosApiInstance, notify }from "@/helper/helper";

import {
  Upload,
  MapPin,
  BedDouble,
  Bath,
  Home,
  User,
  Link,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { useRef, useState } from "react";

export default function AddPropertyPage({ agent,propertydata,}) {

const route= useRouter()

  const [a_name, seta_name] = useState("");

  const nameRef = useRef(null);
  const agentRef = useRef(null);
  const priceRef = useRef(null);
  const property_Type_Ref = useRef(null);
  const stateRef = useRef(null);
  const cityRef = useRef(null);
  const locationRef = useRef(null);
  const areaRef = useRef(null);
  const bathRef = useRef(null);
  const badRef = useRef(null);
  const descriptionRef = useRef(null);
  const front_imageRef = useRef(null);
  const ownerRef = useRef(null);
  const typeRef = useRef(null);

  const submithandler = async (e) => {
    e.preventDefault();

    const alreadyExist = propertydata.data.find((d) => {
      return (
        d.state?.toLowerCase() ===
          stateRef.current.value.toLowerCase() &&
        d.location?.toLowerCase() ===
          locationRef.current.value.toLowerCase() &&
        d.city?.toLowerCase() ===
          cityRef.current.value.toLowerCase()
      );
    });

    if (alreadyExist) {
      alert("Your location already exists");
      return;
    }

    const property = new FormData();

    property.append("name", nameRef.current.value);
    property.append("agent", agentRef.current.value);
    property.append("price", priceRef.current.value);
    property.append("state", stateRef.current.value);
    property.append(
      "propertyType",
      property_Type_Ref.current.value
    );
    property.append("area", areaRef.current.value);
    property.append("city", cityRef.current.value);
    property.append("location", locationRef.current.value);
    property.append("bad", badRef.current.value);
    property.append("bath", bathRef.current.value);
    property.append(
      "description",
      descriptionRef.current.value
    );
    property.append("owner", ownerRef.current.value);
    property.append("type", typeRef.current.value);

    // image
    property.append(
      "front_image",
      front_imageRef.current.files[0]
    );

    // console.log(property);

    await axiosApiInstance.post('property/create',
      property
    )
    notify("Add property sucessfully", 0)
    route.push("/properties")
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-[#fcfbf8] rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        
        {/* LEFT SIDE */}
        <div className="bg-[#24231e] text-white p-10 flex flex-col justify-center">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Add Your Property
          </h1>

          <p className="text-gray-300 text-lg mb-10 leading-8">
            Add your property details and connect
            with thousands of buyers.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Home size={30} />
              <p className="text-lg">
                Modern Property Listing UI
              </p>
            </div>

            <div className="flex items-center gap-4">
              <MapPin size={30} />
              <p className="text-lg">
                Add State, City & Area
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Upload size={30} />
              <p className="text-lg">
                Upload Property Images
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 lg:p-10 bg-[#fcfbf8]">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Property Details
          </h2>

          <p className="text-gray-500 mb-8">
            Fill all required property information.
          </p>

          <form
            className="space-y-7"
            onSubmit={submithandler}
          >
            {/* PROPERTY TITLE */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Property Title
              </label>

              <input
                type="text"
                ref={nameRef}
                placeholder="Luxury Villa"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* AGENT + STATUS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2 font-semibold text-gray-700">
                  Agent Name
                </label>

                <select
                  ref={agentRef}
                  value={a_name}
                  onChange={(e) =>
                    seta_name(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="">
                    Select Agent
                  </option>

                  {agent.map((d, index) => {
                    return (
                      <option
                        key={index}
                        value={d.name}
                      >
                        {d.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-700">
                  Property Status
                </label>

                <select
                  ref={typeRef}
                  className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="">
                    Select Status
                  </option>

                  <option value="Sale">
                    Sale
                  </option>

                  <option value="Rent">
                    Rent
                  </option>
                </select>
              </div>
            </div>

            {/* OWNER */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Owner Name
              </label>

              <div className="relative">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={20}
                />

                <input
                  ref={ownerRef}
                  type="text"
                  placeholder="Enter owner name"
                  className="w-full border border-gray-300 rounded-2xl pl-12 pr-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>

            {/* PRICE */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Price
              </label>

              <input
                ref={priceRef}
                type="number"
                placeholder="2500000"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* LOCATION */}
            <div>
              <label className="block mb-4 text-lg font-semibold text-gray-700">
                Location Details
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <input
                  ref={stateRef}
                  type="text"
                  placeholder="State"
                  className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
                />

                <input
                  ref={cityRef}
                  type="text"
                  placeholder="City"
                  className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div className="relative">
                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={20}
                />

                <input
                  ref={locationRef}
                  type="text"
                  placeholder="Area / Locality"
                  className="w-full border border-gray-300 rounded-2xl pl-12 pr-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>

            {/* TYPE */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Property Type
              </label>

              <select
                ref={property_Type_Ref}
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
              >
                <option>Select Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>House</option>
                <option>Office</option>
              </select>
            </div>

            {/* BED + BATH */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input
                ref={badRef}
                type="number"
                placeholder="Bedrooms"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
              />

              <input
                ref={bathRef}
                type="number"
                placeholder="Bathrooms"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* AREA */}
            <div>
              <input
                ref={areaRef}
                type="number"
                placeholder="Area sqft"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* DESCRIPTION */}
            <div>
              <textarea
                ref={descriptionRef}
                rows="5"
                placeholder="Write property details..."
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 bg-[#f7f5f0] outline-none focus:ring-2 focus:ring-black resize-none"
              ></textarea>
            </div>

            {/* IMAGE */}
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Upload Property Image
              </label>

              <input
                ref={front_imageRef}
                type="file"
                className="w-full border border-dashed border-gray-400 rounded-2xl px-5 py-4 bg-[#f7f5f0] cursor-pointer"
              />
            </div>

            {/* BUTTON */}
            
            <button
              type="submit"
              className="w-full bg-[#24231e] hover:bg-gray-800 text-white py-4 rounded-2xl text-lg font-semibold transition-all duration-300 hover:scale-[1.02] shadow-xl"
            >
              Add Property
            </button>
          
          </form>
        </div>
      </div>
    </div>
  );
}