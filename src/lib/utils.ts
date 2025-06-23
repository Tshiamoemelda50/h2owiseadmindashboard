import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const API_BASE_URL = "http://localhost:8080";

export const API_ENDPOINTS = {
  AUTH: `${API_BASE_URL}/auth`,
  NOTIFICATION: `${API_BASE_URL}/notification`,
  ADMIN_LOGIN: "http://localhost:8080/auth/api/admin-login",
  CUSTOMERS: `${API_BASE_URL}/admin-service/api/customers`,
  ADD_CUSTOMER: `${API_BASE_URL}/auth/api/create-customer`,

  GET_ALL_REPORTS: `${API_BASE_URL}/report/api/reports`,
};
