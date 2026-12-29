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

import { useEffect, useRef, useState } from "react";
import PropertyMedia from "@/components/web/PropertyMedia";

export default function AddPropertyPage({ agent,propertydata,}) {

const route= useRouter()

  const [a_name, seta_name] = useState("");
  const [frontPreview, setFrontPreview] = useState("");
  const [otherPreviews, setOtherPreviews] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [userLoaded, setUserLoaded] = useState(false);
  const [ownerEmail, setOwnerEmail] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitLock = useRef(false);

  useEffect(() => () => {
    if (frontPreview.startsWith("blob:")) URL.revokeObjectURL(frontPreview);
    otherPreviews.forEach((preview) => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    });
  }, [frontPreview, otherPreviews]);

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
  const other_imagesRef = useRef(null);
  const property_videoRef = useRef(null);
  const typeRef = useRef(null);

  const fillOwnerDetails = (profile) => {
    setOwnerName(profile?.name || "");
    if (stateRef.current) stateRef.current.value = profile?.state || "";
    if (locationRef.current) locationRef.current.value = profile?.location || "";
  };

  const fetchOwnerDetails = async (email) => {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail) return;
    setProfileLoading(true);
    try {
      const response = await axiosApiInstance.get(`user/profile/${encodeURIComponent(normalizedEmail)}`);
      if (response.data?.flag !== 0 || !response.data?.user) throw new Error(response.data?.message || "Owner profile not found.");
      fillOwnerDetails(response.data.user);
    } catch (error) {
      setOwnerName("");
      notify(error.response?.data?.message || error.message || "Could not load owner details for this email.", 1);
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    let user = null;
    try {
      user = JSON.parse(sessionStorage.getItem("authenticatedUser") || "null");
    } catch {
      user = null;
    }
    if (active) setCurrentUser(user);
    if (active) setUserLoaded(true);
    if (user?.type === "Property Owner" && user.email) {
      setOwnerEmail(user.email);
      setOwnerName(user.name || "");
      setProfileLoading(true);
      axiosApiInstance.get(`user/profile/${encodeURIComponent(user.email)}`)
        .then((response) => {
          if (active && response.data?.flag === 0) fillOwnerDetails(response.data.user);
        })
        .catch((error) => {
          if (active) notify(error.response?.data?.message || "Could not load your owner profile details.", 1);
        })
        .finally(() => { if (active) setProfileLoading(false); });
    } else if (user?.type === "Agent" && agentRef.current) {
      seta_name(user.name || "");
    }
    return () => { active = false; };
  }, []);

  const submithandler = async (e) => {
    e.preventDefault();
    if (submitLock.current) return;

    const normalize = (value) => String(value || "").normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
    const alreadyExist = (propertydata?.data || []).some((d) =>
      normalize(d.state) === normalize(stateRef.current.value) &&
      normalize(d.location) === normalize(locationRef.current.value) &&
      normalize(d.city) === normalize(cityRef.current.value)
    );

    if (alreadyExist) {
      notify("A property is already listed at this location.", 1);
      return;
    }

    const mainImage = front_imageRef.current?.files?.[0];
    const additionalImages = Array.from(other_imagesRef.current?.files || []);
    const video = property_videoRef.current?.files?.[0];
    if (!mainImage) {
      alert("Please select the main property image.");
      return;
    }
    if (additionalImages.length > 3) {
      alert("Please select up to 3 additional images.");
      return;
    }
    if (!ownerEmail.trim() || !ownerName.trim()) {
      notify("Enter a verified owner email and load the owner details before submitting.", 1);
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
    property.append("owner", ownerName.trim());
    property.append("owner_email", ownerEmail.trim().toLowerCase());
    property.append("type", typeRef.current.value);

    property.append("front_image", mainImage);
    additionalImages.forEach((image) => property.append("other_images", image));
    if (video) property.append("property_video", video);

    submitLock.current = true;
    setIsSubmitting(true);
    try {
      const response = await axiosApiInstance.post("property/create", property);
      if (response.data?.flag !== 0) throw new Error(response.data?.message || response.data?.msg || "Property upload failed.");
      notify("Add property sucessfully", 0);
      route.push(currentUser?.type === "Property Owner"
        ? `/property_owner/main/${encodeURIComponent(ownerEmail.trim().toLowerCase())}`
        : "/properties");
    } catch (error) {
      notify(error.response?.data?.message || error.response?.data?.msg || error.message || "Property upload failed.", 1);
    } finally {
      submitLock.current = false;
      setIsSubmitting(false);
    }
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
            {!userLoaded ? (
              <div className="rounded-2xl border border-[#d9cfb7] bg-[#f7f4ec] px-5 py-4 text-sm text-[#625b4d]">Loading owner information…</div>
            ) : currentUser?.type === "Property Owner" ? (
              <div className="rounded-2xl border border-[#d9cfb7] bg-[#f7f4ec] px-5 py-4 text-sm leading-6 text-[#625b4d]">
                {profileLoading ? "Loading your saved owner details…" : "Your owner name and email are saved from your verified account and kept private on public listings."}
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="property-owner-email" className="mb-2 block font-semibold text-gray-700">
                    Owner Email
                  </label>
                  <input
                    id="property-owner-email"
                    type="email"
                    value={ownerEmail}
                    onChange={(event) => {
                      setOwnerEmail(event.target.value);
                      setOwnerName("");
                      if (stateRef.current) stateRef.current.value = "";
                      if (locationRef.current) locationRef.current.value = "";
                    }}
                    onBlur={() => fetchOwnerDetails(ownerEmail)}
                    required
                    placeholder="owner@example.com"
                    className="w-full rounded-2xl border border-gray-300 bg-[#f7f5f0] px-5 py-4 outline-none focus:ring-2 focus:ring-black"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    {profileLoading ? "Loading saved owner details…" : "Enter a verified property owner email to load saved details."}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-gray-700">
                    Owner Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <input
                      value={ownerName}
                      onChange={(event) => setOwnerName(event.target.value)}
                      type="text"
                      placeholder="Enter owner name"
                      required
                      className="w-full rounded-2xl border border-gray-300 bg-[#f7f5f0] py-4 pl-12 pr-5 outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>
              </>
            )}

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

            <div className="space-y-5">
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Main Property Image (required)</label>
                <input ref={front_imageRef} type="file" accept="image/*" required onChange={(event) => setFrontPreview(event.target.files?.[0] ? URL.createObjectURL(event.target.files[0]) : "")} className="w-full border border-dashed border-gray-400 rounded-2xl px-5 py-4 bg-[#f7f5f0] cursor-pointer" />
                {frontPreview && <div className="relative mt-4 aspect-[4/3] max-h-[360px] overflow-hidden rounded-2xl border border-[#b99a5a]/30 bg-[#171a1f]">
                  <PropertyMedia src={frontPreview} alt="Main property image preview" className="h-full w-full object-contain" />
                  <button type="button" onClick={() => { front_imageRef.current.value = ""; setFrontPreview(""); }} className="absolute right-2 top-2 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-red-700 shadow" aria-label="Unselect main property image">Remove</button>
                </div>}
              </div>
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Additional Images (up to 3)</label>
                <input ref={other_imagesRef} type="file" accept="image/*" multiple onChange={(event) => setOtherPreviews(Array.from(event.target.files || []).slice(0, 3).map((file) => URL.createObjectURL(file)))} className="w-full border border-dashed border-gray-400 rounded-2xl px-5 py-4 bg-[#f7f5f0] cursor-pointer" />
                {otherPreviews.length > 0 && <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {otherPreviews.map((preview, index) => <div key={preview} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#b99a5a]/30 bg-[#171a1f]">
                    <PropertyMedia src={preview} alt={`Additional property image preview ${index + 1}`} className="h-full w-full object-contain" />
                    <button type="button" onClick={() => { const files = Array.from(other_imagesRef.current?.files || []); files.splice(index, 1); const transfer = new DataTransfer(); files.forEach((file) => transfer.items.add(file)); other_imagesRef.current.files = transfer.files; setOtherPreviews(files.map((file) => URL.createObjectURL(file))); }} className="absolute right-2 top-2 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-red-700 shadow" aria-label={`Unselect additional image ${index + 1}`}>Remove</button>
                  </div>)}
                </div>}
              </div>
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Property Video (optional)</label>
                <input ref={property_videoRef} type="file" accept="video/mp4,video/webm,video/quicktime,.m4v,.ogv" className="w-full border border-dashed border-gray-400 rounded-2xl px-5 py-4 bg-[#f7f5f0] cursor-pointer" />
              </div>
            </div>

            {/* BUTTON */}
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-2xl bg-[#24231e] py-4 text-lg font-semibold text-white shadow-xl transition-all duration-300 hover:bg-gray-800 hover:scale-[1.02] disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Adding Property…" : "Add Property"}
            </button>
          
          </form>
        </div>
      </div>
    </div>
  );
}
