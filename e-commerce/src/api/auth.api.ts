
import { readApiResponse } from "@/lib/api-response";

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: init.credentials ?? "same-origin",
    headers: { "Content-Type": "application/json", ...init.headers },
  });
  return readApiResponse<T>(response, "Request failed");
}

// Register
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export async function registerUser(data: RegisterData) {
  return request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Login
export interface LoginData {
  email: string;
  password: string;
}

export async function loginUser(data: LoginData) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function requestPasswordReset(email: string) {
  return request<{ message?: string }>("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function verifyPasswordResetCode(resetCode: string) {
  return request<{ message?: string }>("/api/auth/verify-reset-code", {
    method: "POST",
    body: JSON.stringify({ resetCode }),
  });
}

export async function resetPassword(email: string, newPassword: string) {
  return request<{ message?: string }>("/api/auth/reset-password", {
    method: "PUT",
    body: JSON.stringify({ email, newPassword }),
  });
}

export async function changePassword(data: {
  currentPassword: string;
  password: string;
  rePassword: string;
}) {
  return request<{ message?: string }>("/api/auth/change-password", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
