import axios from "axios";
import { cookies } from "next/headers";

const emptyUserResponse = {
  Agent: [],
  Property_Owner: [],
  Client: [],
  user: [],
  count: 0,
  unauthorized: false,
};

// Server-side fetch used only by the admin panel. It forwards the admin
// session cookie to /user/getall so every account, Active and Inactive,
// is available to admin pages.
const getAdminUserData = async () => {
  const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASE_URL;

  if (!apiBaseUrl) {
    return emptyUserResponse;
  }

  const unauthorized = { ...emptyUserResponse, unauthorized: true };

  try {
    const token = (await cookies()).get("adminSessionToken")?.value || "";
    const url = new URL("user/getall", apiBaseUrl).toString();
    const res = await axios.get(url, {
      timeout: 10000,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      validateStatus: (status) => status < 500,
    });

    if (res.status === 401 || res.status === 403) return unauthorized;
    if (res.data?.flag !== 0) return unauthorized;

    const users = res.data.user || [];
    return {
      Agent: users.filter((a) => a.type === "Agent"),
      Property_Owner: users.filter((a) => a.type === "Property Owner"),
      Client: users.filter((a) => a.type === "Client"),
      user: users,
      count: users.filter((a) => a.type === "Agent").length,
      unauthorized: false,
    };
  } catch (error) {
    return unauthorized;
  }
};

export default getAdminUserData;
