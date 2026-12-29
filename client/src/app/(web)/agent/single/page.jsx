

// import SingleAgentPage from "@/components/web/SingleAgent"
// import getAgentData from "@/api_calls/getUserData"

// export default async function SearchPage({agentData}) {

// const dataJson= await getAgentData()
// const data= dataJson.Agent

//   return (
//     <SingleAgentPage agentData={data}/>
               
//   )
// }




import SingleAgentPage from "@/components/web/SingleAgent";
import getAgentData from "@/api_calls/getUserData";
import getPropertyData from "@/api_calls/getproperty";

export default async function SearchPage({ searchParams }) {
  const dataJson = await getAgentData();
  const propertyJson = await getPropertyData();

  return (
    <SingleAgentPage
      agentData={dataJson.Agent || []}
      propertyData={propertyJson.data || []}
      imageBaseUrl={propertyJson.imgUrl || ""}
      location={searchParams.location || ""}
      name={searchParams.name || ""}
      state={searchParams.state || ""}
    />
  );
}
