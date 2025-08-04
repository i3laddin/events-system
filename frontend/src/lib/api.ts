import { getApiUrl } from '@/utils/config';
import axios, { InternalAxiosRequestConfig } from 'axios';

const isServer = typeof window === "undefined";

const axios_api = axios.create({
  baseURL: getApiUrl(),
  withCredentials: true,
});

axios_api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  if (isServer) {
    try {
      const { cookies } = await import("next/headers");
      const cookieStore = await cookies();
      
      const cookieHeader = cookieStore.toString();
      if (cookieHeader) {
        config.headers.set('Cookie', cookieHeader);
      }      
    } catch (error) {
      console.error('Error accessing cookies:', error);
    }
  }
     
  return config;
});

axios_api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error),
);

export default axios_api;