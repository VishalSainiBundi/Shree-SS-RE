import VisitForm from "@/components/visitForm"
import getAgentData from "@/api_calls/getUserData"
import { getPropertyById } from "@/api_calls/getproperty"

const VISITFORM= async({ params })=>{

const { property_id } = await params

const data= await getAgentData()
const agent= data

// Backend-enforced lookup: booking a visit for an Inactive property is blocked.
const property= await getPropertyById(property_id)
  return(
    <VisitForm agent={agent} property= {property.data}/>
  )
}

export default VISITFORM
