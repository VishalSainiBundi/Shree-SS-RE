import ContectProperty from "@/components/web/contect_property_agent"
import getAgentData from "@/api_calls/getUserData"




const  Agentemail= async ()=>{

    const agent= await getAgentData()
    const data = agent.Agent

     return(
<ContectProperty agentdata={data}/>
     )
}

export default Agentemail