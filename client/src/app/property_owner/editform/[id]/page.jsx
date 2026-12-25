import EditForm from "@/components/auth/edit";
import getAgentData from "@/api_calls/getUserData";
import getProperty from "@/api_calls/getproperty";

const Editform = async () => {
  const agentJson = await getAgentData();

  const agentData = agentJson?.user;

  const propertyData = await getProperty();

  return (
    <EditForm agent={agentData} propertyData={propertyData}
    />
  );
};

export default Editform;