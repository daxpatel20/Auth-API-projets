import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://backend-auth-gdiz.onrender.com/api/auth";


export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData) => {
    const res = await axios.post(`${BASE_URL}/register`, userData);
    return res.data;
  }
);


export const loginUser = createAsyncThunk(
  "auth/login",
  async (userData) => {
    const res = await axios.post(`${BASE_URL}/login`, userData);

  
    localStorage.setItem("token", res.data.token);

    return res.data;
  }
);

export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (userData) => {
    const res = await axios.put(`${BASE_URL}/change-password`, userData, {
      headers: {
        Authorization: `Bearer ${userData.token}`,
      },
    });

    return res.data;
  }
);

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (data) => {
    const response = await axios.post(
      `${BASE_URL}/forgot-password`,
      data
    );

    console.log("Forgot Password Response:", response.data);
    return response.data;
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ email, otp, newPassword }) => {
    const response = await axios.post(
      `${BASE_URL}/reset-password`,
      { email, otp, newPassword }
    );

    return response.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
    loading: false,
    emailVerify: false,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })


      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.emailVerify = true;
      })
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;