import axios from "axios";
import getProperty from "@/api_calls/getproperty";
import Payments from "@/components/admin/payments";

export default async function AdminPaymentsPage() {
  const [propertiesResponse, paymentsResponse] = await Promise.all([
    getProperty(),
    axios.get(`${process.env.NEXT_PUBLIC_APIBASE_URL}payment/get`).catch(() => ({ data: { data: [] } })),
  ]);
  const properties = propertiesResponse?.data || [];
  const payments = paymentsResponse.data?.flag === 0 ? paymentsResponse.data.data : [];
  return <Payments initialPayments={payments} properties={properties} />;
}
