import getAdminProperty from "@/api_calls/getAdminProperty";
import getAdminPayments from "@/api_calls/getAdminPayments";
import Payments from "@/components/admin/payments";

export default async function AdminPaymentsPage() {
  const [propertiesResponse, paymentsResponse] = await Promise.all([
    getAdminProperty(),
    getAdminPayments(),
  ]);
  const properties = propertiesResponse?.data || [];
  return <Payments initialPayments={paymentsResponse.data || []} properties={properties} unauthorized={paymentsResponse.unauthorized} />;
}
