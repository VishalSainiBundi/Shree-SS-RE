import getProperty from "@/api_calls/getproperty";
import HomeSections from "@/components/web/HomeSections";

export default async function RealEstateHomePage() {
  const properties = await getProperty();
  return <HomeSections properties={properties} />;
}
