import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { UserType } from '../types/UserType';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserType | null>(null);

  const setUser = (payload: UserType) => {
    user.value = payload;
  };

  const logout = () => {
    user.value = null;
    localStorage.removeItem('token');
  };

  return { user, setUser, logout };
});
