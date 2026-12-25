import LoginAuthPage from "@/components/auth/AuthPage"
import getAgentData from "@/api_calls/getUserData"

const authPage= async ()=>{

const dataJson=await getAgentData()
const data= dataJson.user


  return(
    <LoginAuthPage agentData={data}/>
  )
}

export default authPage
