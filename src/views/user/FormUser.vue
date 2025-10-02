<template>
  <v-container fluid>
    <v-card class="pa-4 ma-10" rounded="lg" color="black">
      <v-card-title class="text-h4 mb-6 font-weight-bold ">Criar Conta</v-card-title>
      <v-row align="center">
        <v-row class="ml-5">
          <v-col cols="5" class="ml-5">
            <div>
              <p class="font-weight-bold title_color">Nome</p>
              <v-text-field
                v-model="name"
                variant="solo"
                bg-color="#18181c"
                width="640"
              ></v-text-field>
            </div>
            <div>
              <p class="font-weight-bold">Senha</p>
              <v-text-field
                v-model="password"
                variant="solo"
                bg-color="#18181c"
                width="640"
              ></v-text-field>
            </div>
          </v-col>
          <v-col cols="5" class="ml-5">
            <div>
              <p class="font-weight-bold title_color">E-mail</p>
              <v-text-field
                v-model="email"
                variant="solo"
                bg-color="#18181c"
                width="640"
              ></v-text-field>
            </div>
            <div>
              <p class="font-weight-bold">Confirme sua senha</p>
              <v-text-field
                v-model="password_confirmation"
                variant="solo"
                bg-color="#18181c"
                width="640"
              ></v-text-field>
            </div>
          </v-col>
        </v-row>
      </v-row>
      <v-row class="d-flex justify-end mr-3 mb-1">
        <v-btn class="text-subtitle-1" color="green" @click="handleRegister">Salvar</v-btn>  
      </v-row>
    </v-card>
  </v-container>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { register } from '../../services/auth';
import { useRouter } from 'vue-router';

const router = useRouter();

const name = ref('');
const email = ref('');
const password = ref('');
const password_confirmation = ref('');

const handleRegister = async () => {
  const pwd = password.value.trim();
  const confirmPwd = password_confirmation.value.trim();

  if (pwd !== confirmPwd) {
    alert('As senhas não conferem!');
    return;
  }

  try {
   await register(
      name.value,
      email.value,
      password.value,
      password_confirmation.value
    );

    alert('Cadastro realizado com sucesso!');
    router.push('/');
  } catch (error: any) {
    console.error('Erro ao cadastrar:', error);
    alert(error.response?.data?.message || 'Erro no cadastro');
  }
};

</script>
<style scoped>
.card_background {
  background-color: black;
  color: white;
}
.bg_color {
  background-color: #18181c !important;
  color: white;
}

.title_color {
  color: #F44336 ;
}
</style>

