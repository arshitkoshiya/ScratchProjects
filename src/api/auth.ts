// src/api/auth.ts
import api from "./axios";


export async function signup(name: string, email: string, password: string) {
  const res: any = await api.post("/auth/signup", { name, email, password });
  return res.data;
}

export async function login(email: string, password: string) {
  const res: any = await api.post("/auth/login", { email, password });
  return res.data;
}
// export interface AuthResponse {
//   token: string;
//   user: User;
// }

// export async function signup(
//   name: string,
//   email: string,
//   password: string
// ): Promise<AuthResponse> {
//   const res: any = await api.post("/auth/signup", { name, email, password });
//   return res.data;
// }

// export async function login(
//   email: string,
//   password: string
// ): Promise<AuthResponse> {
//   const res: any = await api.post("/auth/login", { email, password });
//   return res.data;
// }
