"use client";
import getAgentData from "@/api_calls/getUserData";
import getProperty from "@/api_calls/getproperty";
import PersonalAgent from "@/components/personalAgent";

 const agentJson= await getAgentData()
    const agentData=agentJson.Agent

const prpertydata=await  getProperty()
getAgentData
export default function SingleAgentPage() {


  return (
    <PersonalAgent agentData={agentData} propertyData={prpertydata}/>
  );
}