// frontend/src/api/auth.api.ts
import axios from "axios";
import type { User } from "../types/auth";

const API_URL = "http://localhost:5000/api/auth"; // backend base URL

// Define response types
interface LoginResponse {
  token: string;
}

interface ProfileResponse {
  user: User;
}

// login
export const loginApi = (username: string, password: string) =>
  axios.post<LoginResponse>(`${API_URL}/login`, { username, password });

// register
export const registerApi = (username: string, password: string) =>
  axios.post(`${API_URL}/register`, { username, password });

// ✅ profile → FIXED to use `/me`
export const profileApi = (token: string) =>
  axios.get<ProfileResponse>(`${API_URL}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

// logout
export const logoutApi = (token: string) =>
  axios.post(`${API_URL}/logout`, null, {
    headers: { Authorization: `Bearer ${token}` },
  });
