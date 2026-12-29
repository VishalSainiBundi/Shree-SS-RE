"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useTranslation } from "@/i18n/useTranslation";

export default function SearchSection({ agentData = [] }) {
  const { t } = useTranslation();
  const router = useRouter();

  const [name, setName] = useState("");
  const [state, setState] = useState("");
  const [location, setLocation] = useState("");

  // Unique States
  const stateFilter = useMemo(() => {
    return agentData.filter(
      (item, index, self) =>
        index === self.findIndex((d) => d.state === item.state)
    );
  }, [agentData]);


  // Filter by state
  const filteredAgents = useMemo(() => {
    if (!state) return agentData;

    return agentData.filter(
      (item) => item.state === state
    );
  }, [agentData, state]);


  // Unique Names
  const nameFilter = useMemo(() => {
    return filteredAgents.filter(
      (item, index, self) =>
        index === self.findIndex(
          (d) => d.name === item.name
        )
    );
  }, [filteredAgents]);


  // Unique Locations
  const locationFilter = useMemo(() => {
    return filteredAgents.filter(
      (item, index, self) =>
        index === self.findIndex(
          (d) => d.location === item.location
        )
    );
  }, [filteredAgents]);


  const handleSearch = () => {

    if (!name || !state || !location) {
      alert(t("common.fillAllFields"));
      return;
    }

    router.push(
      `/agent/single?location=${encodeURIComponent(location)}
      &name=${encodeURIComponent(name)}
      &state=${encodeURIComponent(state)}`
    );
  };


  return (
    <section className="relative z-30 w-full">

      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        <div
          className="
          bg-[#fcfbf8]/90 backdrop-blur-2xl
          border border-white/40
          rounded-3xl md:rounded-[35px]
          shadow-[0_20px_80px_rgba(0,0,0,0.12)]
          p-4 sm:p-6 lg:p-8
          "
        >

          <div
            className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            lg:grid-cols-4
            gap-4 sm:gap-5
            "
          >


            {/* State */}
            <div className="flex flex-col">

              <label className="text-sm font-semibold text-gray-500 mb-2">
                {t("agentSearch.state")}
              </label>

              <select
                value={state}
                onChange={(e)=>{

                  setState(e.target.value);
                  setName("");
                  setLocation("");

                }}
                className="
                w-full
                h-12 sm:h-14
                bg-[#f8fafc]
                border border-[#e5e0d5]
                rounded-xl sm:rounded-2xl
                px-4
                text-sm sm:text-base
                outline-none
                focus:border-black
                "
              >

                <option value="">
                  {t("agentSearch.selectState")}
                </option>

                {
                  stateFilter.map((item)=>(
                    <option
                      key={item._id}
                      value={item.state}
                    >
                      {item.state}
                    </option>
                  ))
                }

              </select>

            </div>



            {/* Location */}
            <div className="flex flex-col">

              <label className="text-sm font-semibold text-gray-500 mb-2">
                {t("agentSearch.location")}
              </label>


              <select
                value={location}
                onChange={(e)=>setLocation(e.target.value)}
                className="
                w-full
                h-12 sm:h-14
                bg-[#f8fafc]
                border border-[#e5e0d5]
                rounded-xl sm:rounded-2xl
                px-4
                text-sm sm:text-base
                outline-none
                focus:border-black
                "
              >

                <option value="">
                  {t("agentSearch.selectLocation")}
                </option>


                {
                  locationFilter.map((item)=>(
                    <option
                      key={item._id}
                      value={item.location}
                    >
                      {item.location}
                    </option>
                  ))
                }

              </select>

            </div>




            {/* Agent Name */}
            <div className="flex flex-col">

              <label className="text-sm font-semibold text-gray-500 mb-2">
                {t("agentSearch.agentName")}
              </label>


              <select
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className="
                w-full
                h-12 sm:h-14
                bg-[#f8fafc]
                border border-[#e5e0d5]
                rounded-xl sm:rounded-2xl
                px-4
                text-sm sm:text-base
                outline-none
                focus:border-black
                "
              >

                <option value="">
                  {t("agentSearch.selectAgent")}
                </option>


                {
                  nameFilter.map((item)=>(
                    <option
                      key={item._id}
                      value={item.name}
                    >
                      {item.name}
                    </option>
                  ))
                }


              </select>

            </div>




            {/* Button */}
            <div className="flex items-end">

              <button

                onClick={handleSearch}

                className="
                w-full
                h-12 sm:h-14
                rounded-xl sm:rounded-2xl
                bg-[#24231e]
                text-white
                font-semibold
                text-base sm:text-lg
                hover:bg-gray-900
                transition-all
                active:scale-95
                "
              >

                {t("agentSearch.searchAgent")}

              </button>


            </div>


          </div>


        </div>

      </div>


    </section>
  );
}