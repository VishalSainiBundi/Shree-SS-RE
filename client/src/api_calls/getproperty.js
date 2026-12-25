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

export default getProperty
