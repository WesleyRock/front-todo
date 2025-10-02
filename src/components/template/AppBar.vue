<template>
    <v-app-bar
      app
      color="#111112"
    >
      <v-container class="d-flex justify-center align-center bar-margin">
        <v-row>
          <v-col cols="5" class="d-flex mt-2"  @click="goToHome" style="cursor: pointer;">
            <v-icon class="ml-5 mr-4" size="x-large" color="red">mdi-format-list-checks</v-icon>
            <v-app-bar-title>ToDo Web  </v-app-bar-title>
          </v-col>
        </v-row>

        <v-menu
          v-model="menu"
          :close-on-content-click="false"
          location="bottom"
        >
          <template v-slot:activator="{ props }">
            <v-btn icon> 
              <v-icon v-bind="props" size="x-large">mdi-account</v-icon>
            </v-btn>
          </template>
          <v-card min-width="300" class="subcard">
            <v-list class="subcard">
              <v-list-item
              color="red"
                :subtitle="authStore.user?.email"
                :title="authStore.user?.name"
              >
              </v-list-item>
            </v-list>
            <v-list
              :lines="false"
              density="compact"
              class="subcard"
              nav
            >
            </v-list>
            <v-divider></v-divider>
            <v-list class="subcard">
                <v-list-item title="Sair" @click="handleLogout" style="cursor: pointer;">
                  <template v-slot:prepend>
                    <v-icon>mdi-logout</v-icon>
                  </template>
                </v-list-item>
              </v-list>
          </v-card>
        </v-menu>
    </v-container>
  </v-app-bar>
</template>
<script lang="ts" setup>
import router from '../../router/index.ts';
import { ref } from 'vue'
import { logout } from '../../services/auth.ts';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../store/authStore.ts';

const authStore = useAuthStore();

const route = useRouter();
const menu = ref(false)

const goToHome = () => {
  route.push('/');
};
async function handleLogout() {
  try {
    await logout();
    router.push('/') 
  } catch (error) {
    console.error('Erro no logout:', error);
  }
}

</script>
<style scoped>
h1 {
  color: #a50034;
}

.bar-margin {
  margin-left: 340px;
  margin-right: 340px;
}

.subcard {
  background-color: black !important;
  color: white !important;

}
</style>