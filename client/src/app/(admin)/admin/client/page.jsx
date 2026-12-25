import CustomerPage from "@/components/admin/client"
import getAgentData from "@/api_calls/getUserData"



const customer=async ()=>{

const data = await getAgentData()
const client= data.Client
    return(
        <CustomerPage customers={client}/>
    )
}

export default customer
