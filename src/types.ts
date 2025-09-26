// src/types.ts
export interface User {
  _id?: string;
  name: string;
  email: string;
}

export interface Task {
  _id?: string;
  title: string;
  description?: string;
  completed?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
