"use client";

import { useSelector } from "react-redux";
import en from "./en.json";
import hi from "./hi.json";

export function useTranslation() {
  const language = useSelector((state) => state.user.language || "en");
  const messages = language === "hi" ? hi : en;
  return { language, t: (key, vars = {}) => Object.entries(vars).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), messages[key] || en[key] || key) };
}
