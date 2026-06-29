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
