import axios from "axios";
import { toast } from "react-toastify";

const notify = (msg, flag) =>toast(msg, { type: flag === 0 ? "success" : "error",});

const axiosApiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_APIBASE_URL,
});

// utils/validateIdProof.js

  const ValidateIdProof = (type, value) => {
  const input = value.trim().toUpperCase();

  switch (type) {
    case "Aadhaar":
      return /^[2-9][0-9]{11}$/.test(input);

    case "Pan":
      return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(input);

    case "Voter":
      return /^[A-Z]{3}[0-9]{7}$/.test(input);

    default:
      return false;
  }
};

export  {axiosApiInstance, notify, ValidateIdProof}
