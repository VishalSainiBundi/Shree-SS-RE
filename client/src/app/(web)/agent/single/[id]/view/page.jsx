import ViewSearchPage from "@/components/web/propertyView"
import getProperty from "@/api_calls/getproperty"

export default async function SearchPage() {

  const data= await getProperty()
  return (
   <ViewSearchPage properties={data}/>
  )
}