<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card class="pa-6" width="400">
      <v-card-title class="text-h5">Login</v-card-title>
      <v-card-text>
        <v-text-field label="Email" v-model="email" />
        <v-text-field label="Senha" v-model="password" type="password" />
      </v-card-text>
      <v-card-actions>
        <v-btn class="text-subtitle-1" color="#a50034" @click="handleLogin" :loading="loading" block
          >Entrar</v-btn
        >
      </v-card-actions>
      <v-card-actions>
        <v-btn
          class="text-subtitle-1"
          color="green"
          @click="handleRegister"
          :loading="loading"
          block
          >Cadastrar</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login, getMyUser } from '../../services/auth';
import { useAuthStore } from '../../store/authStore';

const email = ref('');
const password = ref('');
const loading = ref(false);
const router = useRouter();

const authStore = useAuthStore();

const handleLogin = async () => {
  loading.value = true;
  try {
    const response = await login(email.value, password.value);
    const token = response.data.access_token;
    localStorage.setItem('token', token);

    const userResponse = await getMyUser();
    const user = userResponse.data;

    authStore.setUser(user);
    localStorage.setItem('user_id', user.id.toString());
    localStorage.setItem('user_name', user.name);
    localStorage.setItem('user_email', user.email);

    router.push('/home');
  } catch (error: any) {
    console.error('Erro no login', error);
    alert(error.response?.data?.message || 'Login falhou, verifique suas credenciais');
  } finally {
    loading.value = false;
  }
};

const handleRegister = async () => {
  router.push({ name: 'Create' });
};
</script>
