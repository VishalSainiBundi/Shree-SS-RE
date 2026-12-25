"use client";

import { useEffect } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store";
import { initializeUser, setLanguage } from "./userSlice";

function RestoreUser({ children }) {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.user.language || "en");

  useEffect(() => {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
  }, [language]);

  useEffect(() => {
    try {
      const savedUser = sessionStorage.getItem("authenticatedUser");
      const restoredUser = savedUser ? JSON.parse(savedUser) : null;
      dispatch(initializeUser(restoredUser));
      if (process.env.NODE_ENV !== "production" && restoredUser) console.info("[Auth] User session detected", { accountType: restoredUser.type || "user" });
      const preferenceInitialized = localStorage.getItem("siteLanguageInitialized");
      if (!preferenceInitialized) {
        localStorage.setItem("siteLanguage", "en");
        localStorage.setItem("siteLanguageInitialized", "true");
        dispatch(setLanguage("en"));
      } else {
        dispatch(setLanguage(localStorage.getItem("siteLanguage") || "en"));
      }
    } catch {
      sessionStorage.removeItem("authenticatedUser");
      dispatch(initializeUser(null));
    }
  }, [dispatch]);

  useEffect(() => {
    const syncLanguage = (event) => dispatch(setLanguage(event.detail || localStorage.getItem("siteLanguage") || "en"));
    window.addEventListener("site-language-change", syncLanguage);
    return () => window.removeEventListener("site-language-change", syncLanguage);
  }, [dispatch]);

  return children;
}

export default function StoreProvider({ children }) {
  return (
    <Provider store={store}>
      <RestoreUser>{children}</RestoreUser>
    </Provider>
  );
}
