import axios_api from './api';

export const login = <T>(email: string, password: string): Promise<T> => {
  return axios_api.post('/auth/login', { email, password });
};

export const signup = <T>(name: string, email: string, password: string): Promise<T> => {
  return axios_api.post('/auth/signup', { name, email, password });
};

export const getMe = <T>(): Promise<T> => {
  return axios_api.get('/auth/me');
};

export const logoutMe = <T>(): Promise<T> => {
  return axios_api.post('/auth/logout');
};


