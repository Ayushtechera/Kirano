import api from "./api";

export const loginVendor = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  
  return response.data;
};
