import axios from "axios";

const emptyPropertyResponse = {
  data: [],
  ImgUrl: "",
};

const getProperty = async () => {
  const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASE_URL;

  if (!apiBaseUrl) {
    return emptyPropertyResponse;
  }

  try {
    const url = new URL("property/getproperty", apiBaseUrl).toString();
    const res = await axios.get(url, { timeout: 10000 });

    return res.data?.flag === 0 ? res.data : emptyPropertyResponse;
  } catch (error) {
    return emptyPropertyResponse;
  }
};

// Single public property lookup. The backend only returns Active properties,
// so an Inactive property id resolves to the empty response.
const getPropertyById = async (propertyId) => {
  const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASE_URL;

  if (!apiBaseUrl || !propertyId) {
    return emptyPropertyResponse;
  }

  try {
    const url = new URL(`property/getproperty/${propertyId}`, apiBaseUrl).toString();
    const res = await axios.get(url, { timeout: 10000 });

    const payload = res.data?.flag === 0 ? res.data : emptyPropertyResponse;

    return {
      ...payload,
      data: payload.data ? [payload.data] : [],
    };
  } catch (error) {
    return emptyPropertyResponse;
  }
};

export default getProperty;
export { getPropertyById };
