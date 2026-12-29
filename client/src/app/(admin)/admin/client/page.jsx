import Link from "next/link";
import CustomerPage from "@/components/admin/client"
import getAdminUserData from "@/api_calls/getAdminUserData"

const customer = async () => {
  const data = await getAdminUserData()
  const client = data.Client
  return (
    <>
      {data?.unauthorized && (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4">
          <p className="text-sm text-amber-800">
            Admin session expired. Sign in again to load every account, including Inactive ones.
          </p>
          <Link href="/admin-login" className="text-sm font-semibold text-amber-900 underline whitespace-nowrap">
            Sign in again
          </Link>
        </div>
      )}
      <CustomerPage customers={client} />
    </>
  )
}

export default customer
