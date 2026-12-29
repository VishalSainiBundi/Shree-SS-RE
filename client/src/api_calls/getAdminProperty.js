import axios from "axios";
import { cookies } from "next/headers";

const emptyPropertyResponse = {
  data: [],
  ImgUrl: "",
  unauthorized: false,
};

// Server-side fetch used only by the admin panel. It forwards the admin
// session cookie to the backend so /property/getall can return every
// property, Active and Inactive.
const getAdminProperty = async () => {
  const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASE_URL;

  if (!apiBaseUrl) {
    return emptyPropertyResponse;
  }

  const unauthorized = { ...emptyPropertyResponse, unauthorized: true };

  try {
    const token = (await cookies()).get("adminSessionToken")?.value || "";
    const url = new URL("property/getall", apiBaseUrl).toString();
    const res = await axios.get(url, {
      timeout: 10000,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      validateStatus: (status) => status < 500,
    });

    if (res.status === 401 || res.status === 403) return unauthorized;

    return res.data?.flag === 0 ? { ...res.data, unauthorized: false } : unauthorized;
  } catch (error) {
    return unauthorized;
  }
};

export default getAdminProperty;
