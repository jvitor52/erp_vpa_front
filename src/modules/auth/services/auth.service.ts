import { api } from "../../../services/api";

interface LoginRequest {
  empresa: string;
  email: string;
  senha: string;
}

export async function login(data: LoginRequest) {
  const response = await api.post("/login", data);

  return response.data;
}