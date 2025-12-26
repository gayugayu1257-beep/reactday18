import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
api.interceptors.request.use((config) => {
  console.log("➡️ Request:", config.method, config.url);
  return config;
});

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    console.log("✅ Response:", response.status);
    return response;
  },
  (error) => {
    console.log("❌ API Error");
    return Promise.reject(error);
  }
);

export default api;
