<template>
  <v-dialog v-model="dialog" width="600">
    <template v-slot:activator="{ props }">
      <v-btn
        v-bind="props"
        icon
        size="large"
        color="#F44336"
        class="fab"
      >
        <v-icon size="32">mdi-checkbox-marked-circle-minus-outline</v-icon>
      </v-btn>
    </template>

    <v-card color="black">
      <v-btn icon elevation="0" color="black" @click="dialog = false">
        <v-icon size="small">mdi-close</v-icon>
      </v-btn>

      <v-card-title class="text-h6 red_main">
        Criar uma tarefa
      </v-card-title>

      <v-card-text>
        <v-row>
          <v-col cols="5" class="ml-5">
            <div>
              <p class="font-weight-bold title_color">Nome da tarefa</p>
              <v-text-field
                v-model="title"
                variant="solo"
                bg-color="#18181c"
                width="300"
              ></v-text-field>
            </div>
            <div>
              <p class="font-weight-bold">Descrição</p>
              <v-text-field
                v-model="description"
                variant="solo"
                bg-color="#18181c"
                width="360"
              ></v-text-field>
            </div>
          </v-col>
        </v-row>
      </v-card-text>

      <v-card-actions class="justify-end">
        <v-btn color="#4caf50" class="text-body-1" @click="handleTask">
          Postar
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { createTask } from '../../services/task';
const dialog = ref(false);
const title = ref('');
const description = ref('');
const completed = ref(false);
import emitter from '../../eventBus';

const handleTask = async () => {
  try {
    await createTask({
      title: title.value,
      description: description.value,
      completed: false,
    });

    emitter.emit('taskCreated');

    title.value = '';
    description.value = '';
    completed.value = false;
    dialog.value = false;
  } catch (error: any) {
    console.error('Erro ao cadastrar:', error);
    alert(error.response?.data?.message || 'Erro no cadastro');
  }
};
</script>

<style scoped>
.fab {
  position: fixed;
  bottom: 60px;
  right: 80px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.3);
}

.red_main {
  color: #F44336;
}
</style>
