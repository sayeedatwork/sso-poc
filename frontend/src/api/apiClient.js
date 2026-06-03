import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

let interceptorInstalled = false;

export function registerAuthInterceptor(getAccessTokenSilently) {
  if (interceptorInstalled) return;

  apiClient.interceptors.request.use(async (config) => {
    const token = await getAccessTokenSilently();
    if (!config.headers) config.headers = {};
    config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  interceptorInstalled = true;
}

export async function fetchProfile() {
  const response = await apiClient.get("/profile");
  return response.data;
}

export async function fetchPermissions() {
  const response = await apiClient.get("/permissions");
  return response.data;
}

export async function fetchOrders() {
  const response = await apiClient.get("/orders");
  return response.data;
}
