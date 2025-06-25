import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const API_BASE_URL = "https://h2owise-api-gateway-faekarcnbqamddfs.eastus-01.azurewebsites.net";

export const API_ENDPOINTS = {
  AUTH: `${API_BASE_URL}/auth`,
  PUSH_NOTIFICATION: `${API_BASE_URL}/notification/send`,
  ADMIN_LOGIN: `${API_BASE_URL}/auth/api/admin-login`,
  CUSTOMERS: `${API_BASE_URL}/admin-service/api/customers`,
  ADD_CUSTOMER: `${API_BASE_URL}/auth/api/create-customer`,

  GENERATE_USER: `${API_BASE_URL}/auth/api/generate-user`,

  ADD_NOTIFICATION_FOR_CUSTOMER : `${API_BASE_URL}/database-notification/notifications`,

  GET_ALL_REPORTS: `${API_BASE_URL}/report/api/reports`,
};
