
import getProperty from "@/api_calls/getproperty";
import getAgentData from "@/api_calls/getUserData";
import ViewDetail from "@/components/web/ViewDetail";

export default async function ViewDetails() {
  const data= await getProperty()
  const agent= await getAgentData()
  const Agentdata= agent.Agent

  // console.log(data,"dddddda")

return(
  <ViewDetail Property={data} agent={Agentdata}/>
  
)
}