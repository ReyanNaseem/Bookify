import { createSlice } from "@reduxjs/toolkit";

// ✅ Read from localStorage when app loads
const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

const initialState = {
  isLoggedIn: !!token, // true if token exists
  role: role ? role : "user",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state) => {
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.role = "user";

      // ✅ Clear localStorage on logout
      localStorage.removeItem("token");
      localStorage.removeItem("id");
      localStorage.removeItem("role");
    },
    changeRole: (state, action) => {
      state.role = action.payload;
    },
  },
});

export const authActions = authSlice.actions;
export default authSlice.reducer;