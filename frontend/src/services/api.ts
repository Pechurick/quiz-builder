import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

export interface Quiz {
  id: number;
  title: string;
  description?: string;
  _count: {
    questions: number;
  };
}

export default api;
