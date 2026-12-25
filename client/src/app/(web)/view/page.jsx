import ViewSearchPage from "@/components/web/propertyView"
import getProperty from "@/api_calls/getproperty"

export default async function SearchPage() {

  const data = await getProperty()
  // console.log(data,"aaaaaaa")
  return (
   <ViewSearchPage properties={data}/>
  )
}