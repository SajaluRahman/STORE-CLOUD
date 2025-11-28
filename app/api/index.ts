"use client";

import axios from "axios";
import { baseUrl } from "./const";

// Securely get token only on client side
export const getAccessToken = (): string | null => {
  if (typeof window === "undefined") return null;

  const token = localStorage.getItem("auth_token");
  return token ? `Bearer ${token}` : null;
};

// Optional: Function to set token (useful after login)
export const setAccessToken = (token: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("auth_token", token);
  }
};

// Optional: Clear token (on logout)
export const clearAccessToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("auth_token");
  }
};

// Create axios instance
const api = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to attach token dynamically
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = token;
    } else {
      delete config.headers.Authorization;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (optional but recommended) - handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Optional: redirect to login or trigger logout
      clearAccessToken();
      // window.location.href = "/login"; // Uncomment if you want auto-redirect
    }
    return Promise.reject(error);
  }
);

// Reusable error handler
const handleError = (error: any) => {
  console.error("API Error:", error.response || error);
  const status = error?.response?.status;
  const message = error?.response?.data?.message || "Something went wrong";

  if (status === 401) {
    return { error: true, message: "Session expired. Please log in again." };
  }

  return { error: true, message };
};

// API Methods
export const postRequest = async ({ url, data }: { url: string; data?: any }) => {
  try {
    const res = await api.post(url, data);
    return res.data;
  } catch (error: any) {
    return handleError(error);
  }
};

export const putRequest = async ({ url, data }: { url: string; data?: any }) => {
  try {
    const res = await api.put(url, data);
    return res.data;
  } catch (error: any) {
    return handleError(error);
  }
};

export const getRequest = async (url: string) => {
  try {
    const res = await api.get(url);
    return res.data;
  } catch (error: any) {
    return handleError(error);
  }
};

export const patchRequest = async ({ url, data }: { url: string; data?: any }) => {
  try {
    const res = await api.patch(url, data);
    return res.data;
  } catch (error: any) {
    return handleError(error);
  }
};

export const deleteRequest = async (url: string) => {
  try {
    const res = await api.delete(url);
    return res.data;
  } catch (error: any) {
    return handleError(error);
  }
};

// File/Image Uploads (with proper headers)
export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await api.post("/images/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: any) {
    return handleError(error);
  }
};

export const uploadFile = async ({ file, url }: { file: File; url: string }) => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await api.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (error: any) {
    return handleError(error);
  }
};