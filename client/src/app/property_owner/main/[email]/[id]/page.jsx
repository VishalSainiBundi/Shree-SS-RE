import OwnerView from "@/components/owner/view"
import getProperty from "@/api_calls/getproperty"

const ownerView=  async () => {

    const property= await getProperty()

    return(<OwnerView Property={property}/>)
}

export default ownerView