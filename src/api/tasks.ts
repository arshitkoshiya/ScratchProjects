// src/api/tasks.ts
import api from "./axios";
import { Task } from "../types";

export async function getTasks() {
  const res = await api.get("/tasks");
  return res.data;
}

export async function createTask(payload: {
  title: string;
  description?: string;
}) {
  const res = await api.post("/tasks", payload);
  return res.data;
}

export async function updateTask(id: string, payload: Partial<Task>) {
  const res = await api.put(`/tasks/${id}`, payload);
  return res.data;
}

export async function deleteTask(id: string) {
  await api.delete(`/tasks/${id}`);
}
// export async function getTasks(): Promise<Task[]> {
//   const res: any = await api.get("/tasks");
//   return res.data;
// }

// export async function createTask(payload: {
//   title: string;
//   description?: string;
// }): Promise<Task> {
//   const res: any = await api.post("/tasks", payload);
//   return res.data;
// }

// export async function updateTask(
//   id: string,
//   payload: Partial<Task>
// ): Promise<Task> {
//   const res: any = await api.put(`/tasks/${id}`, payload);
//   return res.data;
// }

// export async function deleteTask(id: string): Promise<void> {
//   await api.delete(`/tasks/${id}`);
// }
