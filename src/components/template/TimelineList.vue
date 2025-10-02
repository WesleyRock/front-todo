<template>
  <v-container>
    <v-data-table
      :headers="headers"
      :items="taskStore.tasks"
      item-value="id"
      show-select
    >
      <template v-slot:header.data-table-select="{ allSelected, selectAll, someSelected }">
        <v-checkbox-btn
          :indeterminate="someSelected && !allSelected"
          :model-value="allSelected"
          color="primary"
          @update:model-value="selectAll(!allSelected)"
        />
      </template>
      <template v-slot:item.data-table-select="{ internalItem, isSelected, toggleSelect }">
        <v-checkbox-btn
          :model-value="isSelected(internalItem)"
          color="primary"
          @update:model-value="toggleSelect(internalItem)"
        />
      </template>
      <template v-slot:item.completed="{ item }">
        <v-chip
          :color="item.completed ? 'green' : 'red'"
          dark
          size="small"
          @click="taskStore.toggleTaskStatus(item)"
          style="cursor: pointer;"
          >
              {{ item.completed ? 'Concluído' : 'Pendente' }}
            </v-chip>
      </template>
      <template v-slot:item.created_at="{ item }">
        <span>{{ dayjs(item.created_at).format('DD/MM/YYYY HH:mm') }}</span>
      </template>
       <template v-slot:item.actions="{ item }">
      <v-menu
        v-model="item.menu"
        offset-y
        close-on-content-click
      >
        <template #activator="{ props }">
          <v-btn icon v-bind="props">
            <v-icon>mdi-dots-vertical</v-icon>
          </v-btn>
        </template>

        <v-list>
          <v-list-item @click="openEditDialog(item)">
            <v-list-item-title>Editar</v-list-item-title>
          </v-list-item>

          <v-list-item @click="taskStore.destroyTask(item.id)">
            <v-list-item-title>Deletar</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </template>
    </v-data-table>
    <v-dialog v-model="editDialog" width="500">
      <v-card color="black">
        <v-card-title class="text-h6 red_main">
          Editar Tarefa
        </v-card-title>

        <v-card-text>
        <v-row>
          <v-col cols="5" class="ml-5">
            <div>
              <p class="font-weight-bold title_color">Nome da tarefa</p>
              <v-text-field
                v-model="editedName"
                variant="solo"
                bg-color="#18181c"
                width="300"
              ></v-text-field>
            </div>
            <div>
              <p class="font-weight-bold">Descrição</p>
              <v-text-field
                v-model="editedDescription"
                variant="solo"
                bg-color="#18181c"
                width="360"
              ></v-text-field>
            </div>
          </v-col>
        </v-row>
      </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn class="text-subtitle-1" text @click="editDialog = false">Cancelar</v-btn>
          <v-btn class="text-subtitle-1"  color="#4caf50" @click="handleEdit">Salvar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';
import dayjs from 'dayjs';
import { useTaskStore } from '../../store/taskStore';
import emitter from '../../eventBus';
import type { TaskType } from '../../types/TaskType';

const taskStore = useTaskStore();

const editingTaskId = ref<number | null>(null)
const editedName = ref('')
const editedDescription = ref('')
const editDialog = ref(false)
const headers = [
  { title: 'ID', key: 'id' },
  { title: 'Título', key: 'title' },
  { title: 'Descrição', key: 'description' },
  { title: 'Status', key: 'completed' },
  { title: 'Criado em', key: 'created_at' },
  { title: 'Ações', key: 'actions' },
];


const openEditDialog = (task: TaskType) => {
  editingTaskId.value = task.id
  editedName.value = task.title
  editedDescription.value = task.description
  editDialog.value = true
}

const handleEdit = async () => {
  if (!editingTaskId.value) return;

  await taskStore.editTask(editingTaskId.value, {
    title: editedName.value,
    description: editedDescription.value
  });

  editDialog.value = false;
};

onMounted(taskStore.fetchTasks);


onMounted(() => {
  emitter.on('taskCreated', taskStore.fetchTasks);
});

onUnmounted(() => {
  emitter.off('taskCreated', taskStore.fetchTasks);
});

</script>
<style scoped>
.red_main {
  color: #F44336;
}
</style>
