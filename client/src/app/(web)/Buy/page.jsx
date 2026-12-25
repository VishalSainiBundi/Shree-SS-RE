import getProperty from "@/api_calls/getproperty"
import BuyPropertyPage from "@/components/web/BuyPage"
const BuyPage = async () => {

const data= await getProperty()

  return (

    <BuyPropertyPage properties={data}/>
  )
}

export default BuyPage