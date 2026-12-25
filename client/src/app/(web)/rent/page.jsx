import RentPage from "@/components/web/rent"
import getProperty from "@/api_calls/getproperty"

const Rent= async()=>{
  const data = await getProperty() 
  return (
    <RentPage properties={data}/>
  )
}

export default Rent