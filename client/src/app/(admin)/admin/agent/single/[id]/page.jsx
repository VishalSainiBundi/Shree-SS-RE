import IdSingle from "@/components/web/IdSingle"
import getAdminUserData from "@/api_calls/getAdminUserData"
import getAdminProperty from "@/api_calls/getAdminProperty"
import AdminSingle_Agent from "@/components/admin/adminSingleAgent"

const SingleId= async ()=>{

    const agentJson= await getAdminUserData()
    const agentData=agentJson.Agent

const prpertydata=await  getAdminProperty()

// console.log(prpertydata,"Property Ka data")

    return(
<AdminSingle_Agent agentData={agentData} propertyData={prpertydata}/>
    )
}

export default SingleId