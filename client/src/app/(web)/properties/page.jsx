import PropertiesPage from "@/components/web/property"
import getProperty from "@/api_calls/getproperty"
const Properties=async ()=>{
    const data= await getProperty()
    return(
       <PropertiesPage properties={data}/> 
    )
}

export default Properties