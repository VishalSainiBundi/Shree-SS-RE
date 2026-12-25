

import SingleAgentPage from "@/components/web/SingleAgent"
import getAgentData from "@/api_calls/getUserData"

export default async function SearchPage({agentData}) {

const dataJson= await getAgentData()
const data= dataJson.Agent

  return (
    <SingleAgentPage agentData={data}/>
               
  )
}