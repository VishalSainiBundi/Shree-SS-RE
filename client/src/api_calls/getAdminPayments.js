import axios from "axios";
import { cookies } from "next/headers";

const getAdminPayments = async () => {
  const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASE_URL;
  if (!apiBaseUrl) return { data: [], unauthorized: false };

  try {
    const token = (await cookies()).get("adminSessionToken")?.value || "";
    const url = new URL("payment/get", apiBaseUrl).toString();
    const response = await axios.get(url, {
      timeout: 10000,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      validateStatus: (status) => status < 500,
    });
    if (response.status === 401 || response.status === 403 || response.data?.flag !== 0) {
      return { data: [], unauthorized: true };
    }
    return { data: response.data.data || [], unauthorized: false };
  } catch {
    return { data: [], unauthorized: true };
  }
};

export default getAdminPayments;
