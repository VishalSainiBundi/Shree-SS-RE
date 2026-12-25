
import Adminpropertyowner from "@/components/adminPropertyOwner"
import getProperty from "@/api_calls/getproperty"
import getAgentData from "@/api_calls/getUserData"

const ownerProperty= async ()=>{

    const Property=  await getProperty()
    const data = await getAgentData()
    const owner = data.Property_Owner
    

    return(
        <Adminpropertyowner Property={Property} owner={owner}/>
    )
}

export default ownerProperty