import axios from "axios";

// The backend's own origin - used for things like resume links, which are
// real files served by Express (port 5000), not part of the React app
// (port 3000). A plain relative "/uploads/..." href would otherwise resolve
// against the React app's own origin and 404 into the SPA's catch-all route.
export const API_ORIGIN = process.env.REACT_APP_API_ORIGIN || "http://localhost:5000";

// Turns a relative path like "/uploads/abc.pdf" returned by the API into a
// full URL on the backend's origin so links to it work as real navigations.
export function resolveFileUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path; // already absolute
  return `${API_ORIGIN}${path}`;
}

const api = axios.create({
  baseURL: "/api",
});

// Attach the JWT token (if present) to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("campushire_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token has expired or is invalid, log the user out automatically
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("campushire_token");
      localStorage.removeItem("campushire_user");
    }
    return Promise.reject(error);
  }
);

export default api;
