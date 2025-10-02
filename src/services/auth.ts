import { api } from './api';

export const login = (email: string, password: string) => {
  return api.post('/auth/login', { email, password });
};

export const register = (name: string, email: string, password: string, password_confirmation: string) => {
  return api.post('/auth/register', { name, email, password, password_confirmation });
};

export const logout = () => {
  return api.post('/auth/logout');
};

export const getMyUser = () => {
  return api.get('/auth/me');
};