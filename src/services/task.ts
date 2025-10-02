import { api } from './api';

export const getTask = () => {
  return api.get('/todos');
};

export const createTask = (payload: { title: string; description: string, completed: false; }) => {
  return api.post('/todos', payload);
};

export const updateTask = (id: number, payload: { title: string; description: string }) => {
  return api.put(`/todos/${id}`, payload)
}

export const deleteTask = (id: number) => {
  return api.delete(`/todos/${id}`);
};

export const toggleTask = (id: number) => {
  return api.patch(`/todos/${id}/toggle`);
};