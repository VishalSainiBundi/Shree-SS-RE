import VisitForm from "@/components/visitForm"
import getAgentData from "@/api_calls/getUserData"
import getProperty from "@/api_calls/getproperty"

const VISITFORM= async()=>{

const data= await getAgentData()
const agent= data

const property=await getProperty()
  return(
    <VisitForm agent={agent} property= {property.data}/>
  )
}

export default VISITFORM