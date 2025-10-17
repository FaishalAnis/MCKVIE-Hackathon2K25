import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const createGrievance = (data) =>
  API.post("/grievances", data, { headers: { "Content-Type": "multipart/form-data" } });
export const fetchUserGrievances = () => API.get("/grievances/my");
export const updateGrievanceStatus = (id, data) =>
  API.patch(`/grievances/${id}`, data);
