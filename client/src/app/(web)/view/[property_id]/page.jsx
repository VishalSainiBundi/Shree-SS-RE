
import { getPropertyById } from "@/api_calls/getproperty";
import getAgentData from "@/api_calls/getUserData";
import ViewDetail from "@/components/web/ViewDetail";

export default async function ViewDetails({ params }) {
  const { property_id } = await params;

  // Backend-enforced lookup: Inactive properties are never returned.
  const data = await getPropertyById(property_id)
  const agent = await getAgentData()
  const Agentdata = agent.Agent

  return(
  <ViewDetail Property={data} agent={Agentdata}/>

)
}
