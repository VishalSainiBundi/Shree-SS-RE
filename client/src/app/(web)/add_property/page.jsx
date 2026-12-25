import AddPropertyPage from "@/components/web/add_property"
import getAgentData from "@/api_calls/getUserData"
import getProperty from "@/api_calls/getproperty"

const Add_property=async ()=>{

const data= await getAgentData()
const agent= data.Agent

const property = await getProperty() 

    return(
        <AddPropertyPage agent={agent} propertydata={property}/>
    )
}

export default Add_property