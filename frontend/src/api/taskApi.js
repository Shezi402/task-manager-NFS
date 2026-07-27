import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Centralized error unwrapping so components get a clean message string
const unwrapError = (error) => {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.request) return "Could not reach the server. Is the backend running?";
  return error.message || "Something went wrong";
};

export const taskApi = {
  getAll: async () => {
    try {
      const { data } = await api.get("/tasks");
      return data.data;
    } catch (error) {
      throw new Error(unwrapError(error));
    }
  },

  create: async (task) => {
    try {
      const { data } = await api.post("/tasks", task);
      return data.data;
    } catch (error) {
      throw new Error(unwrapError(error));
    }
  },

  update: async (id, task) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, task);
      return data.data;
    } catch (error) {
      throw new Error(unwrapError(error));
    }
  },

  remove: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
    } catch (error) {
      throw new Error(unwrapError(error));
    }
  },
};
