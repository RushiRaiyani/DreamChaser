import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true,
});

export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const logoutUser = () =>
  API.post("/auth/logout");

export const forgotPassword = (data) =>
  API.post("/auth/forgot-password", data);

export const resetPassword = (token, password) =>
  API.post(`/auth/reset-password/${token}`, { password });
