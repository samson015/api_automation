// utils/apiClient.js
import { request } from '@playwright/test';

export async function createApiContext(token) {
  const headers = {
    'accept': 'application/json',
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = 'Bearer ' + token;
  }

  return await request.newContext({
    baseURL: process.env.BASE_URL,
    extraHTTPHeaders: headers
  });
}
