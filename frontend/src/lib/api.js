import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const client = axios.create({ baseURL: API });

export const getCategories = () => client.get("/categories").then((r) => r.data);
export const getMaterials = (params) =>
  client.get("/materials", { params }).then((r) => r.data);
export const getMaterial = (id) =>
  client.get(`/materials/${id}`).then((r) => r.data);
export const getStats = () => client.get("/stats").then((r) => r.data);

// ---- Admin ----
const adminHeaders = (token) => ({ headers: { "X-Admin-Token": token } });

export const verifyAdmin = (token) =>
  client.post("/admin/verify", {}, adminHeaders(token)).then((r) => r.data);
export const createMaterial = (data, token) =>
  client.post("/admin/materials", data, adminHeaders(token)).then((r) => r.data);
export const updateMaterial = (id, data, token) =>
  client.put(`/admin/materials/${id}`, data, adminHeaders(token)).then((r) => r.data);
export const deleteMaterial = (id, token) =>
  client.delete(`/admin/materials/${id}`, adminHeaders(token)).then((r) => r.data);
