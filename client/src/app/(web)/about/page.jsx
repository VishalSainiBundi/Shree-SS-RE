import getAgentData from "@/api_calls/getUserData";
import AboutContent from "@/components/web/AboutContent";

export default async function AboutPage() {
  const datajs = await getAgentData();
  const data = datajs.Agent;

  return <AboutContent agents={data} />;
}
