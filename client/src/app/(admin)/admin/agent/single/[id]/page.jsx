import IdSingle from "@/components/web/IdSingle"
import getAgentData from "@/api_calls/getUserData"
import getProperty from "@/api_calls/getproperty"
import AdminSingle_Agent from "@/components/admin/adminSingleAgent"

const SingleId= async ()=>{

    const agentJson= await getAgentData()
    const agentData=agentJson.Agent

const prpertydata=await  getProperty()

// console.log(prpertydata,"Property Ka data")

    return(
<AdminSingle_Agent agentData={agentData} propertyData={prpertydata}/>
    )
}

export default SingleId