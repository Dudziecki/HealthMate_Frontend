export type Role = "patient" | "doctor" | "admin";

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: Role[]; // Используем тип Role здесь
  isBlocked: boolean;
}
