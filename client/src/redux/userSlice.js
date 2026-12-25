import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  status: "loading",
  language: "en",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.status = "authenticated";
    },

    logout: (state) => {
      state.user = null;
      state.status = "guest";
    },
    initializeUser: (state, action) => {
      state.user = action.payload || null;
      state.status = action.payload ? "authenticated" : "guest";
    },
    setLanguage: (state, action) => { state.language = action.payload === "hi" ? "hi" : "en"; },
  },
});

export const { login, logout, initializeUser, setLanguage } = userSlice.actions;
export default userSlice.reducer;
